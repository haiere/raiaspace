import express from "express";
import cors from "cors";

const APP_VERSION = "0.1.6";
const PORT = Number(process.env.PORT) || 3000;
const SEARXNG_URL = (process.env.SEARXNG_URL || "http://searxng:8080").replace(/\/+$/, "");
const FRONTEND_ORIGIN = (process.env.FRONTEND_ORIGIN || "").replace(/\/+$/, "");
const FETCH_TIMEOUT_MS = Math.min(
  Math.max(parseInt(process.env.FETCH_TIMEOUT_MS || "15000", 10) || 15000, 1000),
  60000
);

const MAX_QUERY_LENGTH = 500;
const MAX_EXCLUDE_TERMS = 10;

// RaiaSpace mode → SearXNG category.
// Modes in GENERAL_FALLBACK_MODES have no dedicated SearXNG category yet,
// so they return general web results. The frontend tells the user this.
const MODE_CATEGORY = {
  web: "general",
  ai: "general",
  images: "images",
  videos: "videos",
  news: "news",
  academic: "science",
  maps: "general",
  shopping: "general",
  social: "general",
  files: "general",
};
const GENERAL_FALLBACK_MODES = new Set(["ai", "maps", "shopping", "social", "files"]);

const TIME_RANGES = new Set(["day", "week", "month", "year"]);
const SAFESEARCH_LEVELS = new Set(["0", "1", "2"]);
const LANGUAGE_RE = /^([a-z]{2}(-[A-Z]{2})?|all)$/;
const DOMAIN_RE = /^(?=.{1,253}$)(?!-)[a-z0-9-]+(\.[a-z0-9-]+)+$/;
const FILETYPE_RE = /^[a-z0-9]{1,5}$/;
const EXCLUDE_TERM_RE = /^[\p{L}\p{N}_.:-]{1,60}$/u;

// ── Middleware ──────────────────────────────────────────────
const app = express();
app.disable("x-powered-by");

// The frontend is normally served from the same origin through Caddy,
// so CORS is only enabled when RAIASPACE_FRONTEND_URL is set.
app.use(cors({
  origin: FRONTEND_ORIGIN || false,
  methods: ["GET", "OPTIONS"],
  allowedHeaders: ["Accept"],
  credentials: false,
}));

// Search results must never be cached by browsers or proxies.
app.use("/api", (_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

// ── Helpers ─────────────────────────────────────────────────
function sendError(res, status, code, message) {
  return res.status(status).json({ ok: false, code, error: message });
}

const str = (value) => (typeof value === "string" ? value.trim() : "");

function normalizeSite(value) {
  if (!value) return "";
  const host = value
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .replace(/^www\./, "");
  return DOMAIN_RE.test(host) ? host : null;
}

function safeHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function hostnameOf(value) {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

// Validate every query parameter and build the final SearXNG query.
// Returns { error } on bad input, or { params } on success.
function parseSearchParams(raw) {
  const q = str(raw.q);
  if (!q) return { error: "Enter a search query." };
  if (q.length > MAX_QUERY_LENGTH) {
    return { error: `Search query must be ${MAX_QUERY_LENGTH} characters or fewer.` };
  }

  const mode = str(raw.mode) || "web";
  if (!Object.hasOwn(MODE_CATEGORY, mode)) return { error: "Unknown search mode." };

  const pageNumber = parseInt(str(raw.page), 10);
  const page = Number.isFinite(pageNumber) ? Math.min(Math.max(pageNumber, 1), 10) : 1;

  const language = str(raw.language);
  if (language && !LANGUAGE_RE.test(language)) return { error: "Unsupported language." };

  const timeRange = str(raw.time_range);
  if (timeRange && !TIME_RANGES.has(timeRange)) return { error: "Unsupported time range." };

  const safesearch = str(raw.safesearch);
  if (safesearch && !SAFESEARCH_LEVELS.has(safesearch)) return { error: "Unsupported safe search level." };

  const site = normalizeSite(str(raw.site));
  if (site === null) return { error: "Enter a valid site, such as example.org." };

  const filetype = str(raw.filetype).toLowerCase().replace(/^\./, "");
  if (filetype && !FILETYPE_RE.test(filetype)) return { error: "Unsupported file type." };

  const excludeTerms = str(raw.exclude)
    .split(/\s+/)
    .filter(Boolean)
    .map((term) => term.replace(/^-/, ""));
  if (excludeTerms.length > MAX_EXCLUDE_TERMS) {
    return { error: `Use ${MAX_EXCLUDE_TERMS} exclude terms or fewer.` };
  }
  if (excludeTerms.some((term) => !EXCLUDE_TERM_RE.test(term))) {
    return { error: "Exclude terms can only use letters, numbers, and . : _ -." };
  }

  const exact = str(raw.exact).replace(/"/g, "").slice(0, 200);

  // Build the query. The exact phrase is added to the query, not used instead of it.
  const parts = [q];
  if (exact) parts.push(`"${exact}"`);
  if (site) parts.push(`site:${site}`);
  if (filetype) parts.push(`filetype:${filetype}`);
  for (const term of excludeTerms) parts.push(`-${term}`);

  const params = new URLSearchParams({
    q: parts.join(" "),
    format: "json",
    pageno: String(page),
    categories: MODE_CATEGORY[mode],
  });
  if (language) params.set("language", language);
  if (timeRange) params.set("time_range", timeRange);
  if (safesearch) params.set("safesearch", safesearch);

  return { params, q, mode, page };
}

// Keep only the fields the frontend needs, with URLs checked for safe schemes.
function normalizeResults(results) {
  return results
    .map((r) => {
      const url = safeHttpUrl(r.url);
      if (!url) return null;
      return {
        title: typeof r.title === "string" ? r.title.trim() : "",
        url,
        snippet: typeof r.content === "string" ? r.content.trim().slice(0, 500) : "",
        domain: hostnameOf(url),
        engine: r.engine || (Array.isArray(r.engines) ? r.engines[0] : "") || "",
        publishedDate: typeof r.publishedDate === "string" ? r.publishedDate : "",
        thumbnail: safeHttpUrl(r.thumbnail || r.img_src || ""),
      };
    })
    .filter(Boolean);
}

// ── Health check ────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "raiaspace-backend", version: APP_VERSION });
});

// ── Search endpoint ─────────────────────────────────────────
app.get("/api/search", async (req, res) => {
  const parsed = parseSearchParams(req.query);
  if (parsed.error) return sendError(res, 400, "bad_request", parsed.error);

  const { params, q, mode, page } = parsed;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    let upstream;
    try {
      upstream = await fetch(`${SEARXNG_URL}/search?${params.toString()}`, {
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
    } catch (err) {
      if (err.name === "AbortError") {
        return sendError(res, 504, "timeout", "The search took too long. Try again.");
      }
      console.error("[search] upstream unreachable:", err.name);
      return sendError(res, 502, "unreachable", "Could not reach the search service.");
    }

    if (upstream.status === 403) {
      return sendError(res, 502, "upstream_forbidden", "The search service did not accept the request.");
    }
    if (upstream.status === 429) {
      return sendError(res, 429, "rate_limited", "Too many searches. Wait a moment and try again.");
    }
    if (!upstream.ok) {
      return sendError(res, 502, "upstream_error", `The search service returned an error (${upstream.status}).`);
    }

    const contentType = upstream.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return sendError(res, 502, "invalid_response", "The search service returned an unexpected response.");
    }

    let data;
    try {
      data = await upstream.json();
    } catch {
      return sendError(res, 502, "invalid_response", "The search service returned an unexpected response.");
    }

    const results = normalizeResults(Array.isArray(data.results) ? data.results : []);
    const suggestions = Array.isArray(data.suggestions)
      ? data.suggestions.filter((s) => typeof s === "string").slice(0, 10)
      : [];

    return res.json({
      ok: true,
      version: APP_VERSION,
      query: q,
      mode,
      page,
      fallback: GENERAL_FALLBACK_MODES.has(mode),
      number_of_results: typeof data.number_of_results === "number" ? data.number_of_results : results.length,
      results,
      suggestions,
    });
  } finally {
    clearTimeout(timeoutId);
  }
});

// ── Fallbacks ───────────────────────────────────────────────
app.use("/api", (_req, res) => sendError(res, 404, "not_found", "This endpoint does not exist."));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error("[error]", err.name);
  sendError(res, 500, "internal_error", "Something went wrong. Try again.");
});

// ── Start ───────────────────────────────────────────────────
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`RaiaSpace backend ${APP_VERSION} listening on :${PORT}`);
});

// Exit cleanly when Docker stops the container.
process.on("SIGTERM", () => server.close(() => process.exit(0)));
