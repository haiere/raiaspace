/* ============================================================
   RaiaSpace Search v0.1.6
   Strings come from i18n.js (window.RaiaI18n).
   ============================================================ */
(function () {
    "use strict";

    const ICONS = {
        web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>',
        ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M12 18v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M3 12h3M18 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/><circle cx="12" cy="12" r="3.5"/></svg>',
        images: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5-11 11"/></svg>',
        videos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="m21 8-4 3 4 3z"/></svg>',
        news: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h6M7 12h10M7 16h10"/></svg>',
        maps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
        shopping: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6 5 3H2"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
        academic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8l10-5 10 5-10 5-10-5z"/><path d="M6 10.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-5.5"/></svg>',
        social: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="9" r="3"/><circle cx="17" cy="7" r="2.3"/><path d="M2.5 19c.5-3 2.7-5 5.5-5s5 2 5.5 5M14.5 19c.3-2 1.7-3.6 3.4-4.2"/></svg>',
        files: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
        arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
        arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
        clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
        trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
        search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
        close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
        bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
        copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
        share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
        external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>',
        check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
        warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/></svg>',
        sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg>',
        fast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>',
        layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
        shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 8.7 8 11 4.6-2.3 8-6 8-11V5l-8-3z"/><path d="m9 12 2 2 4-4"/></svg>',
        doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
        refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>',
        image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5-11 11"/></svg>'
    };

    ICONS.mic = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

    /* ============ HELPERS ============ */
    const t = (key, vars) => window.RaiaI18n.t(key, vars);
    const $ = id => document.getElementById(id);

    function escapeHTML(s) {
        const d = document.createElement("div");
        d.textContent = String(s == null ? "" : s);
        return d.innerHTML;
    }
    // Attribute values need quotes escaped too. Search results are untrusted.
    function escapeAttr(s) {
        return escapeHTML(s).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function errorKey(code) {
        const key = "err." + code;
        return window.RaiaI18n.has(key) ? key : "err.backend";
    }
    function numberLocale() {
        return window.RaiaI18n.lang === "id" ? "id-ID" : "en-US";
    }

    function toast(message) {
        const stack = $("toastStack");
        if (!stack) return;
        const el = document.createElement("div");
        el.className = "toast";
        el.innerHTML = ICONS.check + "<span>" + escapeHTML(message) + "</span>";
        stack.appendChild(el);
        requestAnimationFrame(() => el.classList.add("show"));
        setTimeout(() => {
            el.classList.remove("show");
            setTimeout(() => el.remove(), 220);
        }, 2800);
    }

    function timeAgo(ts) {
        const diff = Math.max(0, Date.now() - ts);
        const min = Math.floor(diff / 60000);
        if (min < 1) return t("time.justNow");
        if (min < 60) return t("time.minAgo", { n: min });
        const hr = Math.floor(min / 60);
        if (hr < 24) return t("time.hourAgo", { n: hr });
        return t("time.dayAgo", { n: Math.floor(hr / 24) });
    }

    function copyToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text)
                .then(() => toast(t("result.linkCopied")))
                .catch(() => toast(t("result.copyFailed")));
        } else {
            toast(t("result.copyUnsupported"));
        }
    }

    function doShare(title, url) {
        if (navigator.share) {
            navigator.share({ title, url }).catch(() => {});
        } else {
            copyToClipboard(url);
            toast(t("result.shareFallback"));
        }
    }

    /* ============ STORE ============ */
    const Store = {
        get(k, fb) {
            try {
                const v = localStorage.getItem(k);
                return v === null ? fb : JSON.parse(v);
            } catch (e) { return fb; }
        },
        set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
    };

    /* ============ STATE ============ */
    // Same-origin by default (Caddy routes /api to the backend).
    const DEFAULT_API_BASE_URL = "/api";
    const API_TIMEOUT_MS = 15000;
    const FALLBACK_MODES = ["maps", "shopping", "social", "files"];

    const FILTER_DEFAULTS = { fDate: "", fLang: "", fSafe: "1", fFileType: "", fDomain: "", fExclude: "", fExact: "" };
    const FILTER_SELECTS = ["fDate", "fLang", "fSafe", "fFileType"];
    const FILTER_INPUTS = ["fDomain", "fExclude", "fExact"];

    let storedApiUrl = null;
    try { storedApiUrl = localStorage.getItem("raiaspace-api-url"); } catch (e) { /* storage unavailable */ }

    const State = {
        theme: Store.get("rs_theme", "system"),
        reducedMotion: Store.get("rs_reduced_motion", false),
        suggestionsEnabled: Store.get("rs_suggestions", true),
        saveHistory: Store.get("rs_save_history", true),
        history: Store.get("rs_history", []),
        mode: "web",
        filters: {},
        activeFilterCount: 0,
        apiBaseUrl: storedApiUrl || DEFAULT_API_BASE_URL,
        currentPage: 1,
        lastQuery: "",
        lastRender: null,
        activeTab: null
    };

    /* ============ CONSTANTS ============ */
    const MODES = [
        { id: "web", icon: "web" },
        { id: "ai", icon: "ai" },
        { id: "images", icon: "images" },
        { id: "videos", icon: "videos" },
        { id: "news", icon: "news" },
        { id: "maps", icon: "maps" },
        { id: "shopping", icon: "shopping" },
        { id: "academic", icon: "academic" },
        { id: "social", icon: "social" },
        { id: "files", icon: "files" }
    ];
    const MORE_MODE_IDS = ["maps", "shopping", "academic", "social", "files"];

    const FEATURES = [
        { icon: "fast", key: "feature.focus" },
        { icon: "layers", key: "feature.modes" },
        { icon: "mic", key: "feature.voice" },
        { icon: "shield", key: "feature.private" }
    ];

    /* ============ THEME / MOTION ============ */
    function applyTheme() {
        let effective = State.theme;
        if (effective === "system") {
            effective = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        }
        document.documentElement.setAttribute("data-theme", effective);
        document.querySelectorAll("[data-theme-choice]").forEach(btn => {
            btn.setAttribute("aria-pressed", btn.dataset.themeChoice === State.theme ? "true" : "false");
        });
    }

    function setTheme(choice) {
        State.theme = choice;
        Store.set("rs_theme", choice);
        applyTheme();
    }

    function applyMotion() {
        const ms = State.reducedMotion ? "0.001ms" : null;
        document.documentElement.style.setProperty("--dur-fast", ms || "140ms");
        document.documentElement.style.setProperty("--dur-med", ms || "260ms");
    }

    /* ============ DRAWER / MODAL HELPERS ============ */
    function trapFocus(e) {
        if (e.key !== "Tab") return;
        const openEl = document.querySelector(".modal-overlay.open .modal, .side-drawer.open, .mobile-drawer.open");
        if (!openEl) return;
        const focusables = openEl.querySelectorAll('button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])');
        const visible = Array.from(focusables).filter(el => !el.hidden && el.offsetParent !== null);
        if (!visible.length) return;
        const first = visible[0], last = visible[visible.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    function anyOverlayOpen() {
        return !!document.querySelector(".side-drawer.open, .mobile-drawer.open, .modal-overlay.open");
    }

    function openDrawer(overlayId, drawerId, trigger) {
        const overlay = $(overlayId), drawer = $(drawerId);
        if (!overlay || !drawer) return;
        overlay.classList.add("open");
        drawer.classList.add("open");
        if (trigger) trigger.setAttribute("aria-expanded", "true");
        drawer._trigger = trigger;
        const f = drawer.querySelector("button, input, select, a");
        if (f) setTimeout(() => f.focus(), 50);
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", trapFocus);
    }

    function closeDrawer(overlayId, drawerId) {
        const overlay = $(overlayId), drawer = $(drawerId);
        if (!overlay || !drawer) return;
        overlay.classList.remove("open");
        drawer.classList.remove("open");
        if (drawer._trigger) {
            drawer._trigger.setAttribute("aria-expanded", "false");
            drawer._trigger.focus();
        }
        if (!anyOverlayOpen()) {
            document.body.style.overflow = "";
            document.removeEventListener("keydown", trapFocus);
        }
    }

    function openModal(id, trigger) {
        const overlay = $(id);
        if (!overlay) return;
        overlay.classList.add("open");
        overlay._trigger = trigger;
        const f = overlay.querySelector("button, input, [tabindex]");
        if (f) setTimeout(() => f.focus(), 50);
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", trapFocus);
    }

    function closeModal(id) {
        const overlay = $(id);
        if (!overlay) return;
        overlay.classList.remove("open");
        if (overlay._trigger) overlay._trigger.focus();
        if (!anyOverlayOpen()) {
            document.body.style.overflow = "";
            document.removeEventListener("keydown", trapFocus);
        }
    }

    /* ============ DOM REFS ============ */
    const searchForm = $("searchForm");
    const searchInput = $("searchInput");
    const searchBox = document.querySelector(".search-box");
    const clearBtn = $("clearInputBtn");
    const submitBtn = $("submitBtn");
    const validationMsg = $("validationMsg");
    const autocomplete = $("autocomplete");
    const homeView = $("homeView");
    const resultsView = $("resultsView");
    const resultsContent = $("resultsContent");
    const modesRow = $("modesRow");
    const modeDesc = $("modeDesc");
    const trendGrid = $("trendGrid");
    const featureGrid = $("featureGrid");
    const navMoreBtn = $("navMoreBtn");
    const navMoreMenu = $("navMoreMenu");
    const setupAccordion = $("setupAccordion");
    const setupAccordionHead = $("setupAccordionHead");
    const apiBaseUrlInput = $("apiBaseUrlInput");
    const apiStatusPill = $("apiStatusPill");
    const apiStatusText = $("apiStatusText");
    const httpsWarnBanner = $("httpsWarnBanner");
    const dataSourceSub = $("dataSourceSub");
    const settingsBtn = $("settingsBtn");

    /* ============ SETTINGS ============ */
    const toggleReducedMotion = $("toggleReducedMotion");
    toggleReducedMotion.checked = State.reducedMotion;
    toggleReducedMotion.addEventListener("change", e => {
        State.reducedMotion = e.target.checked;
        Store.set("rs_reduced_motion", State.reducedMotion);
        applyMotion();
    });
    applyMotion();

    document.querySelectorAll("[data-theme-choice]").forEach(btn => {
        btn.addEventListener("click", () => setTheme(btn.dataset.themeChoice));
    });
    applyTheme();
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
        if (State.theme === "system") applyTheme();
    });

    const uiLanguageSelect = $("uiLanguageSelect");
    uiLanguageSelect.value = window.RaiaI18n.lang;
    uiLanguageSelect.addEventListener("change", e => window.RaiaI18n.setLanguage(e.target.value));

    const toggleSuggestions = $("toggleSuggestions");
    toggleSuggestions.checked = State.suggestionsEnabled;
    toggleSuggestions.addEventListener("change", e => {
        State.suggestionsEnabled = e.target.checked;
        Store.set("rs_suggestions", State.suggestionsEnabled);
    });

    const toggleSaveHistory = $("toggleSaveHistory");
    toggleSaveHistory.checked = State.saveHistory;
    toggleSaveHistory.addEventListener("change", e => {
        State.saveHistory = e.target.checked;
        Store.set("rs_save_history", State.saveHistory);
    });

    /* ============ BACKEND CLIENT ============ */
    let searchAbortController = null;
    let pillState = { cls: "", key: "status.untested", vars: null };

    // Accepts "/api", "api", "https://api.example.com", "https://api.example.com/".
    // Returns a normalized base with no trailing slash.
    function normalizeApiBaseUrl(raw) {
        const trimmed = (raw || "").trim();
        if (!trimmed) return { valid: false, code: "invalid_url" };
        if (trimmed.startsWith("/") || (!trimmed.includes("://") && !trimmed.startsWith("http"))) {
            let path = trimmed.replace(/\/+$/, "");
            if (!path.startsWith("/")) path = "/" + path;
            return { valid: true, url: path };
        }
        try {
            const parsed = new URL(trimmed);
            if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return { valid: false, code: "invalid_url" };
            return { valid: true, url: (parsed.origin + parsed.pathname).replace(/\/+$/, "") };
        } catch (e) {
            return { valid: false, code: "invalid_url" };
        }
    }

    function buildBackendUrl(query, filters, mode, page, base) {
        const norm = normalizeApiBaseUrl(base || State.apiBaseUrl || DEFAULT_API_BASE_URL);
        if (!norm.valid) return { valid: false, code: norm.code };

        const f = Object.assign({}, FILTER_DEFAULTS, filters || {});
        const params = new URLSearchParams({ q: query, mode, page: String(page || 1) });
        if (f.fLang) params.set("language", f.fLang);
        if (f.fDate) params.set("time_range", f.fDate);
        if (f.fSafe !== "") params.set("safesearch", f.fSafe);
        if (f.fFileType) params.set("filetype", f.fFileType);
        if (f.fDomain) params.set("site", f.fDomain);
        if (f.fExclude) params.set("exclude", f.fExclude);
        if (f.fExact) params.set("exact", f.fExact);

        return { valid: true, requestUrl: norm.url + "/search?" + params.toString() };
    }

    // Returns { ok: true, data, elapsedMs } or { ok: false, code, technical }.
    // Codes come from the backend, or are "network", "timeout", "cancelled", "invalid_url".
    async function searchWithBackend(query, filters, mode, page, baseOverride) {
        if (searchAbortController) searchAbortController.abort();
        const controller = new AbortController();
        searchAbortController = controller;

        let timedOut = false;
        const timeoutId = setTimeout(() => { timedOut = true; controller.abort(); }, API_TIMEOUT_MS);
        const t0 = performance.now();

        const built = buildBackendUrl(query, filters, mode, page, baseOverride);
        if (!built.valid) { clearTimeout(timeoutId); return { ok: false, code: built.code }; }

        let response;
        try {
            response = await fetch(built.requestUrl, {
                method: "GET",
                headers: { Accept: "application/json" },
                signal: controller.signal
            });
        } catch (err) {
            clearTimeout(timeoutId);
            if (err && err.name === "AbortError") {
                return { ok: false, code: timedOut ? "timeout" : "cancelled" };
            }
            return { ok: false, code: "network" };
        }
        clearTimeout(timeoutId);
        const elapsedMs = performance.now() - t0;

        let payload = null;
        try { payload = await response.json(); } catch (e) { payload = null; }

        if (!response.ok || !payload || payload.ok !== true) {
            const code = payload && typeof payload.code === "string" ? payload.code : "backend";
            return { ok: false, code, technical: "HTTP " + response.status };
        }
        return { ok: true, data: payload, elapsedMs };
    }

    async function checkBackendConnection(base) {
        const norm = normalizeApiBaseUrl(base);
        if (!norm.valid) return { ok: false, code: "invalid_url" };
        const result = await searchWithBackend("connectivity test", {}, "web", 1, norm.url);
        return result.ok ? { ok: true } : { ok: false, code: result.code };
    }

    function setStatusPill(cls, key, vars) {
        if (!apiStatusPill || !apiStatusText) return;
        pillState = { cls, key, vars: vars || null };
        apiStatusPill.className = "status-pill" + (cls ? " " + cls : "");
        apiStatusText.textContent = t(key, vars);
    }

    function checkHttpsMismatch() {
        const pageHttps = location.protocol === "https:";
        const urlHttp = State.apiBaseUrl && State.apiBaseUrl.startsWith("http://");
        httpsWarnBanner.hidden = !(pageHttps && urlHttp);
    }

    function refreshBackendUI() {
        dataSourceSub.textContent = t("settings.sendTo", { url: State.apiBaseUrl });
        checkHttpsMismatch();
    }

    apiBaseUrlInput.value = State.apiBaseUrl;
    refreshBackendUI();

    $("testApiBtn").addEventListener("click", async () => {
        setStatusPill("", "status.testing");
        const r = await checkBackendConnection(apiBaseUrlInput.value);
        if (r.ok) setStatusPill("ok", "status.ok");
        else setStatusPill("err", errorKey(r.code));
    });

    $("saveApiBtn").addEventListener("click", () => {
        const norm = normalizeApiBaseUrl(apiBaseUrlInput.value);
        if (!norm.valid) { setStatusPill("err", "err.invalid_url"); return; }
        State.apiBaseUrl = norm.url;
        try { localStorage.setItem("raiaspace-api-url", norm.url); } catch (e) { /* storage unavailable */ }
        apiBaseUrlInput.value = norm.url;
        setStatusPill("", "status.untested");
        refreshBackendUI();
        toast(t("toast.apiSaved"));
    });

    $("resetApiBtn").addEventListener("click", () => {
        State.apiBaseUrl = DEFAULT_API_BASE_URL;
        try { localStorage.setItem("raiaspace-api-url", DEFAULT_API_BASE_URL); } catch (e) { /* storage unavailable */ }
        apiBaseUrlInput.value = DEFAULT_API_BASE_URL;
        setStatusPill("", "status.untested");
        refreshBackendUI();
        toast(t("toast.apiReset"));
    });

    function toggleAccordion() {
        const open = setupAccordion.classList.toggle("open");
        setupAccordionHead.setAttribute("aria-expanded", open ? "true" : "false");
    }
    setupAccordionHead.addEventListener("click", toggleAccordion);

    /* ============ NAV / DRAWER WIRING ============ */
    const historyBtn = $("historyBtn");
    historyBtn.addEventListener("click", () => { renderHistory(); openDrawer("historyOverlay", "historyDrawer", historyBtn); });
    settingsBtn.addEventListener("click", () => openDrawer("settingsOverlay", "settingsDrawer", settingsBtn));
    $("mobileHistoryLink").addEventListener("click", () => {
        closeMobileDrawer();
        renderHistory();
        openDrawer("historyOverlay", "historyDrawer", $("mobileMenuBtn"));
    });
    $("mobileSettingsLink").addEventListener("click", () => {
        closeMobileDrawer();
        setTimeout(() => openDrawer("settingsOverlay", "settingsDrawer", settingsBtn), 220);
    });
    $("settingsClose").addEventListener("click", () => closeDrawer("settingsOverlay", "settingsDrawer"));
    $("settingsOverlay").addEventListener("click", () => closeDrawer("settingsOverlay", "settingsDrawer"));
    $("historyClose").addEventListener("click", () => closeDrawer("historyOverlay", "historyDrawer"));
    $("historyOverlay").addEventListener("click", () => closeDrawer("historyOverlay", "historyDrawer"));

    const mobileMenuBtn = $("mobileMenuBtn");
    function openMobileDrawer() { openDrawer("mobileOverlay", "mobileDrawer", mobileMenuBtn); }
    function closeMobileDrawer() { closeDrawer("mobileOverlay", "mobileDrawer"); }
    mobileMenuBtn.addEventListener("click", openMobileDrawer);
    $("mobileDrawerClose").addEventListener("click", closeMobileDrawer);
    $("mobileOverlay").addEventListener("click", closeMobileDrawer);

    /* ============ NAV MORE DROPDOWN ============ */
    function openNavMore() {
        navMoreMenu.hidden = false;
        navMoreMenu.classList.add("open");
        navMoreBtn.setAttribute("aria-expanded", "true");
        const f = navMoreMenu.querySelector(".menu-item");
        if (f) f.focus();
    }
    function closeNavMore(returnFocus) {
        navMoreMenu.hidden = true;
        navMoreMenu.classList.remove("open");
        navMoreBtn.setAttribute("aria-expanded", "false");
        if (returnFocus) navMoreBtn.focus();
    }
    navMoreBtn.addEventListener("click", e => {
        e.stopPropagation();
        if (navMoreMenu.hidden) openNavMore(); else closeNavMore(false);
    });
    document.addEventListener("click", e => {
        if (!navMoreBtn.contains(e.target) && !navMoreMenu.contains(e.target)) closeNavMore(false);
    });
    navMoreMenu.addEventListener("keydown", e => {
        const items = Array.from(navMoreMenu.querySelectorAll(".menu-item"));
        const i = items.indexOf(document.activeElement);
        if (e.key === "Escape") { e.preventDefault(); closeNavMore(true); }
        else if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });

    /* ============ MODE NAV ============ */
    function goToModeFromNav(modeId) {
        setMode(modeId);
        closeNavMore(false);
        if ($("mobileDrawer").classList.contains("open")) closeMobileDrawer();
        if (resultsView.classList.contains("active")) {
            resultsView.classList.remove("active");
            homeView.classList.remove("home-hidden");
        }
        window.scrollTo({ top: 0, behavior: State.reducedMotion ? "auto" : "smooth" });
        setTimeout(() => searchInput.focus(), 100);
    }
    document.querySelectorAll("[data-nav-mode]").forEach(btn => {
        btn.addEventListener("click", () => goToModeFromNav(btn.dataset.navMode));
    });

    const mobileMoreTrigger = $("mobileMoreTrigger");
    const mobileMorePanel = $("mobileMorePanel");
    mobileMoreTrigger.addEventListener("click", () => {
        const isOpen = mobileMoreTrigger.getAttribute("aria-expanded") === "true";
        mobileMoreTrigger.setAttribute("aria-expanded", String(!isOpen));
        mobileMorePanel.hidden = isOpen;
    });

    /* ============ HISTORY ============ */
    function renderHistory() {
        const list = $("historyList");
        if (!State.history.length) {
            list.innerHTML = '<div class="empty-state">' + ICONS.clock + "<div>" + escapeHTML(t("history.empty")) + "</div></div>";
            return;
        }
        list.innerHTML = State.history.slice().reverse().map((h, idx) => {
            const realIdx = State.history.length - 1 - idx;
            return '<div class="history-item">' +
                '<div class="h-icon">' + (ICONS[h.mode] || ICONS.web) + "</div>" +
                '<div class="h-main"><div class="h-query">' + escapeHTML(h.query) + '</div><div class="h-meta">' +
                escapeHTML(t("mode." + h.mode)) + " · " + escapeHTML(timeAgo(h.time)) + "</div></div>" +
                '<button type="button" class="icon-btn h-remove" aria-label="' + escapeAttr(t("aria.removeSearch")) + '" data-remove-idx="' + realIdx + '">' + ICONS.close + "</button>" +
                "</div>";
        }).join("");
        list.querySelectorAll("[data-remove-idx]").forEach(btn => {
            btn.addEventListener("click", () => {
                State.history.splice(parseInt(btn.dataset.removeIdx, 10), 1);
                Store.set("rs_history", State.history);
                renderHistory();
            });
        });
    }

    function clearHistory() {
        State.history = [];
        Store.set("rs_history", []);
        renderHistory();
        toast(t("toast.historyCleared"));
    }
    $("clearHistoryFromSettings").addEventListener("click", clearHistory);
    $("clearAllHistory").addEventListener("click", clearHistory);

    /* ============ MODES ROW ============ */
    function renderModes() {
        modesRow.innerHTML = MODES.map(m =>
            '<button type="button" class="mode-btn" role="tab" aria-selected="' + (m.id === State.mode) + '" data-mode="' + m.id +
            '" data-tooltip="' + escapeAttr(t("mode.desc." + m.id)) + '">' + ICONS[m.icon] +
            "<span>" + escapeHTML(t("mode." + m.id)) + "</span></button>"
        ).join("");
    }

    function updateModeText() {
        modeDesc.textContent = t("mode.desc." + State.mode);
        searchInput.placeholder = t("ph." + State.mode);
    }

    function setMode(modeId) {
        State.mode = modeId;
        modesRow.querySelectorAll(".mode-btn").forEach(b => b.setAttribute("aria-selected", b.dataset.mode === modeId ? "true" : "false"));
        document.querySelectorAll("[data-nav-mode]").forEach(el => {
            if (el.dataset.navMode === modeId) el.setAttribute("aria-current", "page");
            else el.removeAttribute("aria-current");
        });
        navMoreBtn.classList.toggle("has-active", MORE_MODE_IDS.includes(modeId));
        updateModeText();
    }

    modesRow.addEventListener("click", e => {
        const btn = e.target.closest(".mode-btn");
        if (btn) setMode(btn.dataset.mode);
    });
    modesRow.addEventListener("keydown", e => {
        const tabs = Array.from(modesRow.querySelectorAll(".mode-btn"));
        const i = tabs.indexOf(document.activeElement);
        if (i < 0) return;
        if (e.key === "ArrowRight") { e.preventDefault(); tabs[(i + 1) % tabs.length].focus(); }
        if (e.key === "ArrowLeft") { e.preventDefault(); tabs[(i - 1 + tabs.length) % tabs.length].focus(); }
    });

    /* ============ IDEAS / FEATURES ============ */
    function renderIdeas() {
        trendGrid.innerHTML = window.RaiaI18n.list("ideas.items").map((item, i) =>
            '<button type="button" class="trend-card" data-query="' + escapeAttr(item.title) + '">' +
            '<span class="trend-num">' + String(i + 1).padStart(2, "0") + "</span>" +
            '<span class="trend-main">' +
            '<span class="trend-title">' + escapeHTML(item.title) + "</span>" +
            '<span class="trend-cat">' + escapeHTML(item.category) + "</span>" +
            "</span>" +
            '<span class="trend-arrow">' + ICONS.trend + "</span>" +
            "</button>"
        ).join("");
    }
    trendGrid.addEventListener("click", e => {
        const card = e.target.closest(".trend-card");
        if (card) runSearch(card.dataset.query);
    });

    function renderFeatures() {
        featureGrid.innerHTML = FEATURES.map(f =>
            '<article class="feature-card"><div class="feature-icon">' + ICONS[f.icon] + "</div>" +
            "<h3>" + escapeHTML(t(f.key + ".title")) + "</h3>" +
            "<p>" + escapeHTML(t(f.key + ".desc")) + "</p></article>"
        ).join("");
    }

    /* ============ SEARCH INPUT ============ */
    function autoResize() {
        searchInput.style.height = "auto";
        searchInput.style.height = Math.min(searchInput.scrollHeight, 160) + "px";
    }
    function updateSubmitState() {
        const has = searchInput.value.trim().length > 0;
        submitBtn.disabled = !has;
        clearBtn.classList.toggle("show", has);
    }

    searchInput.addEventListener("input", () => {
        autoResize();
        updateSubmitState();
        validationMsg.textContent = "";
        if (State.suggestionsEnabled) renderAutocomplete(searchInput.value);
        else closeAutocomplete();
    });
    searchInput.addEventListener("focus", () => {
        searchBox.classList.add("focused");
        if (State.suggestionsEnabled) renderAutocomplete(searchInput.value);
    });
    searchInput.addEventListener("blur", () => searchBox.classList.remove("focused"));
    searchInput.addEventListener("keydown", e => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            const active = autocomplete.querySelector(".ac-item.active");
            if (active && autocomplete.classList.contains("open")) { active.click(); return; }
            submitSearch();
        } else if (e.key === "Escape") {
            if (autocomplete.classList.contains("open")) closeAutocomplete();
            else searchInput.blur();
        } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            if (autocomplete.classList.contains("open")) {
                e.preventDefault();
                navigateAutocomplete(e.key === "ArrowDown" ? 1 : -1);
            }
        }
    });
    clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        autoResize();
        updateSubmitState();
        closeAutocomplete();
        searchInput.focus();
    });
    searchForm.addEventListener("submit", e => { e.preventDefault(); submitSearch(); });

    function submitSearch() {
        const q = searchInput.value.trim();
        if (!q) { validationMsg.textContent = t("validation.empty"); return; }
        runSearch(q);
    }

    document.addEventListener("click", e => {
        if (!e.target.closest(".search-shell")) closeAutocomplete();
    });

    /* ============ AUTOCOMPLETE ============ */
    let acItems = [];
    function renderAutocomplete(query) {
        const q = query.trim().toLowerCase();
        const groups = [];
        if (q.length > 0) {
            const matches = window.RaiaI18n.list("suggestions").filter(s => s.toLowerCase().includes(q)).slice(0, 5);
            if (matches.length) groups.push({ label: t("ac.suggestions"), items: matches.map(m => ({ text: m, icon: "search" })) });
        }
        const recent = State.history.filter(h => q.length === 0 || h.query.toLowerCase().includes(q)).slice(-10).reverse();
        if (recent.length) groups.push({ label: t("ac.recent"), items: recent.map(h => ({ text: h.query, icon: "clock", removable: true })) });
        const ideas = window.RaiaI18n.list("ideas.items").filter(i => q.length === 0 || i.title.toLowerCase().includes(q));
        if (ideas.length) groups.push({ label: t("ac.ideas"), items: ideas.map(i => ({ text: i.title, icon: "trend", category: i.category })) });

        if (!groups.length) {
            autocomplete.innerHTML = '<div class="ac-list"><div class="empty-state ac-empty">' + escapeHTML(t("ac.none")) + "</div></div>";
            autocomplete.classList.add("open");
            acItems = [];
            return;
        }

        let html = "";
        acItems = [];
        groups.forEach(g => {
            html += '<div class="ac-group-label">' + escapeHTML(g.label) + "</div>";
            g.items.forEach(item => {
                const idx = acItems.length;
                acItems.push(item);
                html += '<div class="ac-item" role="option" data-idx="' + idx + '">' + ICONS[item.icon] +
                    '<span class="ac-text">' + highlightMatch(item.text, q) + "</span>" +
                    (item.category ? '<span class="ac-category">' + escapeHTML(item.category) + "</span>" : "") +
                    (item.removable ? '<button type="button" class="ac-remove" aria-label="' + escapeAttr(t("ac.remove")) + '" data-remove-query="' + escapeAttr(item.text) + '">' + ICONS.close + "</button>" : "") +
                    "</div>";
            });
        });
        autocomplete.innerHTML = '<div class="ac-list" role="presentation">' + html + "</div>";
        autocomplete.classList.add("open");
        autocomplete.querySelectorAll(".ac-item").forEach(el => {
            el.addEventListener("click", ev => {
                if (ev.target.closest(".ac-remove")) return;
                const item = acItems[parseInt(el.dataset.idx, 10)];
                searchInput.value = item.text;
                runSearch(item.text);
            });
        });
        autocomplete.querySelectorAll(".ac-remove").forEach(btn => {
            btn.addEventListener("click", ev => {
                ev.stopPropagation();
                const qt = btn.dataset.removeQuery;
                State.history = State.history.filter(h => h.query !== qt);
                Store.set("rs_history", State.history);
                renderAutocomplete(searchInput.value);
            });
        });
    }

    function highlightMatch(text, q) {
        if (!q) return escapeHTML(text);
        const idx = text.toLowerCase().indexOf(q);
        if (idx === -1) return escapeHTML(text);
        return escapeHTML(text.slice(0, idx)) + "<mark>" + escapeHTML(text.slice(idx, idx + q.length)) + "</mark>" + escapeHTML(text.slice(idx + q.length));
    }

    function navigateAutocomplete(dir) {
        const items = Array.from(autocomplete.querySelectorAll(".ac-item"));
        if (!items.length) return;
        let cur = items.findIndex(i => i.classList.contains("active"));
        items.forEach(i => i.classList.remove("active"));
        cur = (cur + dir + items.length) % items.length;
        items[cur].classList.add("active");
        items[cur].scrollIntoView({ block: "nearest" });
    }

    function closeAutocomplete() { autocomplete.classList.remove("open"); }

    /* ============ FILTERS ============ */
    const filtersToggleBtn = $("filtersToggleBtn");
    const filtersPanel = $("filtersPanel");
    const filterCount = $("filterCount");

    filtersToggleBtn.addEventListener("click", () => {
        const open = filtersPanel.classList.toggle("open");
        filtersToggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    function setFilterBadge(count) {
        filterCount.hidden = count === 0;
        filterCount.textContent = String(count);
    }

    // The label is read from the current option text, so it follows the interface language.
    function filterLabel(id, value) {
        const el = $(id);
        if (!el) return value;
        if (el.tagName === "SELECT") {
            const opt = Array.from(el.options).find(o => o.value === value);
            return opt ? opt.text : value;
        }
        return value;
    }

    $("applyFiltersBtn").addEventListener("click", () => {
        const values = {};
        let count = 0;
        FILTER_SELECTS.forEach(id => {
            const el = $(id);
            values[id] = el.value;
            if (el.value !== FILTER_DEFAULTS[id]) count++;
        });
        FILTER_INPUTS.forEach(id => {
            values[id] = $(id).value.trim();
            if (values[id]) count++;
        });
        State.filters = values;
        State.activeFilterCount = count;
        setFilterBadge(count);
        toast(count ? t("filters.applied", { n: count }) : t("filters.cleared"));
    });

    $("resetFiltersBtn").addEventListener("click", () => {
        Object.keys(FILTER_DEFAULTS).forEach(id => {
            const el = $(id);
            if (el) el.value = FILTER_DEFAULTS[id];
        });
        State.filters = {};
        State.activeFilterCount = 0;
        setFilterBadge(0);
    });

    /* ============ SEARCH / RESULTS ============ */
    let bookmarks = new Set(Store.get("rs_bookmarks", []));
    let lastSubmit = 0;

    function runSearch(query) {
        query = (query || "").trim();
        if (!query) return;
        const now = Date.now();
        if (now - lastSubmit < 400) return;
        lastSubmit = now;

        closeAutocomplete();
        searchInput.value = query;
        State.lastQuery = query;
        State.currentPage = 1;

        if (State.saveHistory) {
            State.history.push({ query, mode: State.mode, time: Date.now() });
            if (State.history.length > 50) State.history.shift();
            Store.set("rs_history", State.history);
        }

        homeView.classList.add("home-hidden");
        resultsView.classList.add("active");
        window.scrollTo({ top: 0, behavior: State.reducedMotion ? "auto" : "smooth" });

        $("resultsQueryText").textContent = query;
        $("resultsModeTag").textContent = t("mode." + State.mode);
        renderResultsFilterChips();
        loadResults(query, State.currentPage);
    }

    function loadResults(query, page) {
        submitBtn.classList.add("loading");
        submitBtn.disabled = true;
        resultsContent.innerHTML = skeletonHTML();
        renderLiveResults(query, page).finally(() => {
            submitBtn.classList.remove("loading");
            updateSubmitState();
        });
    }

    function skeletonHTML() {
        let html = "";
        for (let i = 0; i < 4; i++) {
            html += '<div class="skeleton-card"><div class="sk-line sk-w40"></div><div class="sk-line sk-w90"></div><div class="sk-line sk-w60"></div></div>';
        }
        return html;
    }

    function renderResultsFilterChips() {
        const wrap = $("resultsFilterChips");
        const active = Object.keys(FILTER_DEFAULTS).filter(id => {
            const value = State.filters[id];
            return value !== undefined && value !== "" && value !== FILTER_DEFAULTS[id];
        });
        wrap.innerHTML = active.map(id =>
            '<span class="results-filter-chip">' + escapeHTML(filterLabel(id, State.filters[id])) +
            '<button type="button" aria-label="' + escapeAttr(t("aria.removeFilter")) + '" data-filter-key="' + id + '">' + ICONS.close + "</button></span>"
        ).join("");
        wrap.querySelectorAll("button").forEach(b => {
            b.addEventListener("click", () => {
                const id = b.dataset.filterKey;
                State.filters[id] = FILTER_DEFAULTS[id];
                const el = $(id);
                if (el) el.value = FILTER_DEFAULTS[id];
                State.activeFilterCount = Math.max(0, State.activeFilterCount - 1);
                setFilterBadge(State.activeFilterCount);
                renderResultsFilterChips();
                loadResults(State.lastQuery, State.currentPage);
            });
        });
    }

    function poweredByBadge() {
        return '<span class="powered-by">' + ICONS.shield + "<span>" + escapeHTML(t("results.poweredBy")) + "</span></span>";
    }

    function metaStripHTML(count, elapsedMs) {
        const parts = [];
        if (typeof count === "number" && count > 0) parts.push("<span>" + escapeHTML(t("results.count", { n: count.toLocaleString(numberLocale()) })) + "</span>");
        if (typeof elapsedMs === "number") parts.push("<span>" + escapeHTML(t("results.time", { s: (elapsedMs / 1000).toFixed(2) })) + "</span>");
        return parts.length ? '<div class="results-meta-strip">' + parts.join("") + "</div>" : "";
    }

    function noticeHTML(message) {
        return '<div class="notice-banner" role="note">' + ICONS.warn + "<span>" + escapeHTML(message) + "</span></div>";
    }

    function emptyStateHTML() {
        return '<div class="results-empty">' + ICONS.search + "<h3>" + escapeHTML(t("results.noneTitle")) + "</h3><p>" + escapeHTML(t("results.noneText")) + "</p></div>";
    }

    function relatedSearchesHTML(suggestions) {
        if (!suggestions || !suggestions.length) return "";
        return '<div class="related-searches"><h3>' + escapeHTML(t("results.related")) + '</h3><div class="related-chips">' +
            suggestions.map(s => '<button type="button" class="followup-chip" data-followup="' + escapeAttr(s) + '">' + escapeHTML(s) + "</button>").join("") +
            "</div></div>";
    }

    function paginationHTML(page) {
        return '<div class="pagination-row">' +
            '<button type="button" class="page-btn" id="pagePrevBtn" ' + (page <= 1 ? "disabled" : "") + ">" + ICONS.arrowLeft + "<span>" + escapeHTML(t("pager.prev")) + "</span></button>" +
            '<span class="page-indicator">' + escapeHTML(t("results.pageLabel", { n: page })) + "</span>" +
            '<button type="button" class="page-btn" id="pageNextBtn"><span>' + escapeHTML(t("pager.next")) + "</span>" + ICONS.arrow + "</button></div>";
    }

    function errorScreenHTML(message, technical) {
        return '<div class="error-screen" role="alert">' +
            '<div class="err-icon">' + ICONS.warn + "</div>" +
            "<h3>" + escapeHTML(t("error.title")) + "</h3>" +
            "<p>" + escapeHTML(message) + "</p>" +
            '<div class="modal-btn-row">' +
            '<button type="button" class="btn btn-ghost" id="errSettingsBtn">' + escapeHTML(t("error.openSettings")) + "</button>" +
            '<button type="button" class="btn btn-primary" id="errRetryBtn">' + escapeHTML(t("error.retry")) + "</button>" +
            "</div>" +
            (technical ? '<button type="button" class="error-tech-toggle" id="errTechToggle">' + escapeHTML(t("error.showDetail")) + '</button><div class="error-tech-detail" id="errTechDetail">' + escapeHTML(technical) + "</div>" : "") +
            "</div>";
    }

    function aiSummaryHTML(query, results) {
        const snippets = results.slice(0, 4).map(r => r.snippet).filter(Boolean);
        const summary = snippets.join(" ").replace(/([.!?])\s+/g, "$1|").split("|").slice(0, 4).join(" ");
        return '<section class="ai-answer-box" aria-label="' + escapeAttr(t("mode.ai")) + '">' +
            '<span class="ai-label">' + ICONS.sparkle + "<span>" + escapeHTML(t("mode.ai")) + "</span></span>" +
            "<h2>" + escapeHTML(query) + "</h2>" +
            '<p class="ai-disclaimer">' + escapeHTML(t("ai.disclaimer")) + "</p>" +
            '<p class="ai-answer-text">' + escapeHTML(summary || t("ai.noText")) + "</p>" +
            '<h3 class="ai-sources-title">' + escapeHTML(t("ai.sources")) + "</h3>" +
            '<div class="ai-sources">' + results.slice(0, 4).map(r =>
                '<a class="ai-source-card" href="' + escapeAttr(r.url) + '" target="_blank" rel="noopener noreferrer">' +
                '<span class="src-title">' + escapeHTML(r.title || r.domain) + "</span>" +
                '<span class="src-domain">' + escapeHTML(r.domain) + "</span></a>"
            ).join("") + "</div>" +
            promoInlineHTML() +
            "</section>";
    }

    function promoInlineHTML() {
        return '<div class="promo-inline">' +
            "<span>" + escapeHTML(t("promo.text")) + "</span>" +
            '<a class="btn btn-primary" href="https://hajir.is-a.dev/raia-ai" target="_blank" rel="noopener noreferrer" aria-label="' + escapeAttr(t("promo.aria")) + '">' +
            escapeHTML(t("promo.button")) + ICONS.external + "</a></div>";
    }

    function resultCardHTML(r, query) {
        const bmKey = query + "::" + r.url;
        const isBm = bookmarks.has(bmKey);
        return '<article class="result-card">' +
            '<div class="result-top">' +
            '<span class="result-favicon">' + ICONS.web + "</span>" +
            '<span class="result-domain">' + escapeHTML(r.domain || "") + "</span>" +
            (r.engine ? '<span class="result-engine">· ' + escapeHTML(r.engine) + "</span>" : "") +
            "</div>" +
            '<a class="result-title" href="' + escapeAttr(r.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHTML(r.title || r.url) + "</a>" +
            '<p class="result-snippet">' + escapeHTML(r.snippet || "") + "</p>" +
            '<div class="result-meta">' + escapeHTML(r.url) + "</div>" +
            '<div class="result-actions">' +
            '<button type="button" class="icon-btn' + (isBm ? " active" : "") + '" data-action="bookmark" data-key="' + escapeAttr(bmKey) + '" aria-label="' + escapeAttr(t("aria.bookmark")) + '" data-tooltip="' + escapeAttr(t("tip.bookmark")) + '">' + ICONS.bookmark + "</button>" +
            '<button type="button" class="icon-btn" data-action="copy" data-url="' + escapeAttr(r.url) + '" aria-label="' + escapeAttr(t("aria.copyLink")) + '" data-tooltip="' + escapeAttr(t("tip.copy")) + '">' + ICONS.copy + "</button>" +
            '<button type="button" class="icon-btn" data-action="share" data-title="' + escapeAttr(r.title) + '" data-url="' + escapeAttr(r.url) + '" aria-label="' + escapeAttr(t("aria.share")) + '" data-tooltip="' + escapeAttr(t("tip.share")) + '">' + ICONS.share + "</button>" +
            '<button type="button" class="icon-btn" data-action="open" data-url="' + escapeAttr(r.url) + '" aria-label="' + escapeAttr(t("aria.openNewTab")) + '" data-tooltip="' + escapeAttr(t("tip.open")) + '">' + ICONS.external + "</button>" +
            "</div></article>";
    }

    function mediaGridHTML(results) {
        return '<div class="media-grid">' + results.map(r =>
            '<button type="button" class="media-card" data-action="open" data-url="' + escapeAttr(r.url) + '" aria-label="' + escapeAttr(t("aria.openNamed", { title: r.title || r.domain })) + '">' +
            '<div class="media-thumb-wrap">' +
            '<span class="media-placeholder">' + ICONS.image + "</span>" +
            (r.thumbnail ? '<img class="media-thumb-img" src="' + escapeAttr(r.thumbnail) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : "") +
            "</div>" +
            '<span class="media-caption"><span class="m-title">' + escapeHTML(r.title) + '</span><span class="m-source">' + escapeHTML(r.domain) + "</span></span>" +
            "</button>"
        ).join("") + "</div>";
    }

    function videoGridHTML(results) {
        return '<div class="video-grid">' + results.map(r =>
            '<button type="button" class="video-card" data-action="open" data-url="' + escapeAttr(r.url) + '" aria-label="' + escapeAttr(t("aria.openNamed", { title: r.title || r.domain })) + '">' +
            '<div class="video-thumb-wrap">' +
            (r.thumbnail ? '<img src="' + escapeAttr(r.thumbnail) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : "") +
            '<span class="video-play">' + ICONS.videos + "</span>" +
            "</div>" +
            '<span class="video-info"><span class="v-title">' + escapeHTML(r.title) + '</span><span class="v-meta">' + escapeHTML(r.domain) + (r.publishedDate ? " · " + escapeHTML(r.publishedDate) : "") + "</span></span>" +
            "</button>"
        ).join("") + "</div>";
    }

    function wireMediaThumbs() {
        resultsContent.querySelectorAll(".media-thumb-img, .video-thumb-wrap img").forEach(img => {
            img.addEventListener("error", () => { img.style.display = "none"; });
        });
    }

    function wireResultActions() {
        resultsContent.querySelectorAll('[data-action="bookmark"]').forEach(btn => {
            btn.addEventListener("click", () => {
                const key = btn.dataset.key;
                if (bookmarks.has(key)) { bookmarks.delete(key); btn.classList.remove("active"); toast(t("result.bookmarkRemoved")); }
                else { bookmarks.add(key); btn.classList.add("active"); toast(t("result.bookmarked")); }
                Store.set("rs_bookmarks", Array.from(bookmarks));
            });
        });
        resultsContent.querySelectorAll('[data-action="copy"]').forEach(btn => {
            btn.addEventListener("click", () => copyToClipboard(btn.dataset.url));
        });
        resultsContent.querySelectorAll('[data-action="share"]').forEach(btn => {
            btn.addEventListener("click", () => doShare(btn.dataset.title, btn.dataset.url));
        });
        resultsContent.querySelectorAll('[data-action="open"]').forEach(btn => {
            btn.addEventListener("click", () => {
                if (btn.dataset.url) window.open(btn.dataset.url, "_blank", "noopener,noreferrer");
            });
        });
        resultsContent.querySelectorAll("[data-followup]").forEach(btn => {
            btn.addEventListener("click", () => runSearch(btn.dataset.followup));
        });

        const prevBtn = $("pagePrevBtn");
        const nextBtn = $("pageNextBtn");
        if (prevBtn) prevBtn.addEventListener("click", () => {
            if (State.currentPage > 1) {
                State.currentPage--;
                loadResults(State.lastQuery, State.currentPage);
                window.scrollTo({ top: 0, behavior: "auto" });
            }
        });
        if (nextBtn) nextBtn.addEventListener("click", () => {
            State.currentPage++;
            loadResults(State.lastQuery, State.currentPage);
            window.scrollTo({ top: 0, behavior: "auto" });
        });

        const errRetry = $("errRetryBtn");
        const errSettings = $("errSettingsBtn");
        const errTechToggle = $("errTechToggle");
        if (errRetry) errRetry.addEventListener("click", () => loadResults(State.lastQuery, State.currentPage));
        if (errSettings) errSettings.addEventListener("click", () => openDrawer("settingsOverlay", "settingsDrawer", settingsBtn));
        if (errTechToggle) errTechToggle.addEventListener("click", () => {
            const show = $("errTechDetail").classList.toggle("show");
            errTechToggle.textContent = t(show ? "error.hideDetail" : "error.showDetail");
        });
    }

    // Renders a backend payload. Kept in State so a language change can redraw it without a new request.
    function renderSuccess(payload, elapsedMs, query, page) {
        const results = payload.results || [];
        const render = () => {
            let html = poweredByBadge() + metaStripHTML(payload.number_of_results, elapsedMs);
            if (payload.fallback && FALLBACK_MODES.includes(State.mode)) html += noticeHTML(t("mode.fallbackNotice"));
            if (!results.length) {
                html += emptyStateHTML();
            } else {
                if (State.mode === "ai") html += aiSummaryHTML(query, results);
                if (State.mode === "images") html += mediaGridHTML(results);
                else if (State.mode === "videos") html += videoGridHTML(results);
                else html += results.map(r => resultCardHTML(r, query)).join("");
                html += relatedSearchesHTML(payload.suggestions || []);
                html += paginationHTML(page);
            }
            resultsContent.innerHTML = html;
            wireResultActions();
            wireMediaThumbs();
        };
        State.lastRender = render;
        render();
    }

    function renderFailure(code, technical) {
        const render = () => {
            resultsContent.innerHTML = errorScreenHTML(t(errorKey(code)), technical);
            wireResultActions();
        };
        State.lastRender = render;
        render();
    }

    async function renderLiveResults(query, page) {
        const result = await searchWithBackend(query, State.filters, State.mode, page);
        if (!result.ok) {
            if (result.code === "cancelled") return;
            renderFailure(result.code, result.technical);
            return;
        }
        renderSuccess(result.data, result.elapsedMs, query, page);
    }

    $("backHomeBtn").addEventListener("click", showHome);
    $("logoHome").addEventListener("click", e => { e.preventDefault(); showHome(); });
    function showHome() {
        resultsView.classList.remove("active");
        homeView.classList.remove("home-hidden");
        window.scrollTo({ top: 0, behavior: State.reducedMotion ? "auto" : "smooth" });
    }

    /* ============ MODALS / FOOTER ============ */
    $("footerShortcuts").addEventListener("click", e => { e.preventDefault(); openModal("shortcutsOverlay", e.currentTarget); });
    $("shortcutsClose").addEventListener("click", () => closeModal("shortcutsOverlay"));
    $("shortcutsOverlay").addEventListener("click", e => { if (e.target.id === "shortcutsOverlay") closeModal("shortcutsOverlay"); });

    $("openPrivacyDialogBtn").addEventListener("click", () => openModal("privacyOverlay", $("openPrivacyDialogBtn")));
    $("privacyClose").addEventListener("click", () => closeModal("privacyOverlay"));
    $("privacyOverlay").addEventListener("click", e => { if (e.target.id === "privacyOverlay") closeModal("privacyOverlay"); });

    $("footerHelp").addEventListener("click", e => {
        e.preventDefault();
        openDrawer("settingsOverlay", "settingsDrawer", e.currentTarget);
        if (!setupAccordion.classList.contains("open")) toggleAccordion();
        setTimeout(() => setupAccordion.scrollIntoView({ block: "center", behavior: "smooth" }), 300);
    });

    /* ============ KEYBOARD SHORTCUTS ============ */
    document.addEventListener("keydown", e => {
        const mod = e.ctrlKey || e.metaKey;
        const typing = e.target && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
        if (mod && e.key.toLowerCase() === "k") {
            e.preventDefault();
            searchInput.focus();
        } else if (mod && e.key === "/") {
            e.preventDefault();
            openModal("shortcutsOverlay", document.activeElement);
        } else if (!mod && !typing && e.key === "/") {
            e.preventDefault();
            searchInput.focus();
        } else if (e.key === "Escape") {
            if ($("voiceOverlay").classList.contains("open")) closeVoice();
            ["shortcutsOverlay", "privacyOverlay"].forEach(id => {
                if ($(id).classList.contains("open")) closeModal(id);
            });
            if (settingsDrawerOpen()) closeDrawer("settingsOverlay", "settingsDrawer");
            if ($("historyDrawer").classList.contains("open")) closeDrawer("historyOverlay", "historyDrawer");
            if ($("mobileDrawer").classList.contains("open")) closeMobileDrawer();
            if (!navMoreMenu.hidden) closeNavMore(true);
        }
    });

    function settingsDrawerOpen() { return $("settingsDrawer").classList.contains("open"); }

    /* ============ VOICE SEARCH ============ */
    const voiceBtn = $("voiceBtn");
    const voiceStatus = $("voiceStatus");
    const voiceTranscript = $("voiceTranscript");
    const voiceVisual = $("voiceVisual");
    const voiceStartBtn = $("voiceStartBtn");
    const voiceUseBtn = $("voiceUseBtn");
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null, listening = false, finalTranscript = "", voiceErrored = false;

    function voiceLang() { return window.RaiaI18n.lang === "id" ? "id-ID" : "en-US"; }

    function resetVoiceModal() {
        stopListening();
        finalTranscript = "";
        voiceErrored = false;
        voiceTranscript.textContent = t("voice.placeholder");
        voiceStatus.textContent = SpeechRec ? t("voice.idle") : t("voice.unsupported");
        voiceVisual.classList.remove("listening");
        voiceUseBtn.hidden = true;
        voiceStartBtn.textContent = t("voice.start");
        voiceStartBtn.disabled = !SpeechRec;
    }

    function openVoice() {
        resetVoiceModal();
        openModal("voiceOverlay", voiceBtn);
    }

    function closeVoice() {
        stopListening();
        closeModal("voiceOverlay");
    }

    function startListening() {
        if (!SpeechRec) return;
        recognition = new SpeechRec();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = voiceLang();
        voiceErrored = false;

        recognition.onstart = () => {
            listening = true;
            voiceVisual.classList.add("listening");
            voiceStatus.textContent = t("voice.listening");
            voiceStartBtn.textContent = t("voice.stop");
        };
        recognition.onresult = event => {
            let interim = "";
            for (let i = event.resultIndex; i < event.results.length; i++) {
                if (event.results[i].isFinal) finalTranscript += event.results[i][0].transcript;
                else interim += event.results[i][0].transcript;
            }
            voiceTranscript.textContent = (finalTranscript + interim).trim() || t("voice.placeholder");
            voiceUseBtn.hidden = !finalTranscript.trim();
        };
        recognition.onerror = event => {
            voiceErrored = true;
            const denied = event.error === "not-allowed" || event.error === "permission-denied";
            voiceStatus.textContent = t(denied ? "voice.denied" : "voice.error");
        };
        recognition.onend = () => {
            listening = false;
            voiceVisual.classList.remove("listening");
            voiceStartBtn.textContent = t("voice.start");
            if (!voiceErrored) voiceStatus.textContent = t("voice.stopped");
        };
        try {
            recognition.start();
        } catch (e) {
            voiceStatus.textContent = t("voice.startFail");
        }
    }

    function stopListening() {
        if (recognition && listening) { try { recognition.stop(); } catch (e) { /* already stopped */ } }
        listening = false;
        voiceVisual.classList.remove("listening");
        voiceStartBtn.textContent = t("voice.start");
    }

    voiceBtn.addEventListener("click", openVoice);
    $("voiceClose").addEventListener("click", closeVoice);
    $("voiceCancelBtn").addEventListener("click", closeVoice);
    $("voiceOverlay").addEventListener("click", e => { if (e.target.id === "voiceOverlay") closeVoice(); });
    voiceStartBtn.addEventListener("click", () => { if (listening) stopListening(); else startListening(); });
    voiceUseBtn.addEventListener("click", () => {
        const text = finalTranscript.trim();
        if (!text) return;
        stopListening();
        closeModal("voiceOverlay");
        runSearch(text);
    });

    /* ============ FLOATING DONATE ============ */
    const donateFloat = $("donateFloat");
    const DONATE_DISMISSED_KEY = "rs_donate_dismissed";
    if (Store.get(DONATE_DISMISSED_KEY, false)) {
        donateFloat.classList.add("hidden");
    } else {
        setTimeout(() => donateFloat.classList.remove("hidden"), 2500);
    }
    $("donateFloatClose").addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        donateFloat.classList.add("hidden");
        Store.set(DONATE_DISMISSED_KEY, true);
    });

    /* ============ LANGUAGE CHANGE ============ */
    // i18n.js updates [data-i18n] text. This redraws the parts built in JavaScript.
    function refreshStrings() {
        renderModes();
        updateModeText();
        renderIdeas();
        renderFeatures();
        renderHistory();
        refreshBackendUI();
        setStatusPill(pillState.cls, pillState.key, pillState.vars);
        if (resultsView.classList.contains("active")) {
            $("resultsModeTag").textContent = t("mode." + State.mode);
            renderResultsFilterChips();
            if (State.lastRender) State.lastRender();
        }
        if ($("voiceOverlay").classList.contains("open")) resetVoiceModal();
        if (autocomplete.classList.contains("open")) renderAutocomplete(searchInput.value);
    }
    document.addEventListener("raia:langchange", refreshStrings);

    /* ============ INIT ============ */
    renderModes();
    updateModeText();
    renderIdeas();
    renderFeatures();
    setMode(State.mode);
    autoResize();
    updateSubmitState();
    setFilterBadge(0);
    renderHistory();
    setStatusPill("", "status.untested");

    console.log("%cRaiaSpace v0.1.6", "color:#3b82f6;font-weight:800;font-size:14px", "backend-proxied SearXNG");
})();
