# RaiaSpace

RaiaSpace is a private search page. It is a static frontend built with plain HTML, CSS, and JavaScript, paired with a small Node.js and Express backend that forwards queries to your own SearXNG instance.

![Version](https://img.shields.io/badge/Version-0.1.6-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![SearXNG](https://img.shields.io/badge/SearXNG-3050C4?style=flat-square&logo=searxng&logoColor=white)

## Overview

RaiaSpace sends each search through a backend that you run. The backend asks your SearXNG instance for JSON results, normalizes them, and returns a stable response to the page. If any part of the chain fails, RaiaSpace shows a clear error. It never shows placeholder or demo results.

```text
Browser -> RaiaSpace backend -> SearXNG (your instance) -> upstream search engines
```

The browser never calls SearXNG directly. This avoids CORS and mixed-content problems, and keeps your SearXNG instance private.

## Features

- Search modes: Web, Raia AI, Images, Videos, News, Maps, Shopping, Academic, Social, and Files
- Filters: time range, language, safe search, file type, site, excluded terms, and exact phrase
- Voice input through the Web Speech API, where the browser supports it
- Search history and bookmarks, stored only in your browser
- Light, dark, and system themes, and a reduced-motion setting
- Interface in English and Bahasa Indonesia, switchable in Settings
- Keyboard shortcuts and a layout that works on mobile, tablet, and desktop
- Docker Compose deployment with automatic HTTPS through Caddy

Raia AI in RaiaSpace is a summary built from the search results on the page. It is not a live AI answer. RaiaSpace also links to Raia AI, a separate project, at https://hajir.is-a.dev/raia-ai.

Some features depend on your SearXNG configuration, enabled engines, browser support, and device permissions. Maps, Shopping, Social, and Files currently return general web results. The page shows a notice when this happens.

## Local Data

RaiaSpace stores the following in your browser's localStorage. Nothing is sent to a RaiaSpace-operated server.

- Theme, reduced-motion, suggestions, and save-history preferences
- Interface language
- Search history (up to 50 entries) and bookmarks
- Backend API base URL (default `/api`)

Search filters are not saved between sessions.

## Getting Started

### Prerequisites

- Docker Engine 24 or newer and Docker Compose v2 for production
- Node.js 20 or newer for running the backend directly
- A SearXNG instance with JSON output enabled (see [SearXNG Configuration](#searxng-configuration))

### Local Development

1. Clone the repository and start SearXNG.

   ```bash
   git clone https://github.com/Haiere/raiaspace.git
   cd raiaspace
   docker run -d --name searxng -p 8080:8080 \
     -v "$PWD/searxng/settings.yml:/etc/searxng/settings.yml:ro" \
     -e SEARXNG_BASE_URL=http://localhost:8080/ \
     -e SEARXNG_SECRET="$(openssl rand -hex 32)" \
     searxng/searxng:latest
   ```

2. Check that SearXNG returns JSON.

   ```bash
   curl -s 'http://localhost:8080/search?q=test&format=json' | head -c 200
   ```

3. Start the backend.

   ```bash
   cd backend
   npm install
   SEARXNG_URL=http://localhost:8080 \
   FRONTEND_ORIGIN=http://localhost:5500 \
   PORT=3000 \
   npm start
   ```

4. Serve the frontend from the repository root.

   ```bash
   python3 -m http.server 5500
   ```

5. Open http://localhost:5500, go to Settings, set the backend API base URL to `http://localhost:3000`, select Test, and then run a search.

The frontend has no build step and no package dependencies.

## Environment Variables

### Backend

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Port the backend listens on |
| `SEARXNG_URL` | `http://searxng:8080` | Base URL of SearXNG. Trailing slashes are removed. |
| `FRONTEND_ORIGIN` | empty | Allowed CORS origin. Leave it empty when the page and the backend share an origin, as in the Docker setup. |
| `FETCH_TIMEOUT_MS` | `15000` | Timeout for SearXNG requests, from 1000 to 60000 milliseconds |

### Docker Compose (`.env`)

Copy `.env.example` to `.env` and fill in every value. Docker Compose stops with an error if a required value is missing.

| Variable | Description |
|---|---|
| `SEARXNG_SECRET` | Secret key for SearXNG. Generate one with `openssl rand -hex 32`. |
| `SEARXNG_BASE_URL` | Base URL SearXNG uses internally. The SearXNG port is not published. |
| `RAIASPACE_FRONTEND_URL` | Public origin of the site, with `https://` and no trailing slash |
| `DOMAIN_FRONTEND` | Bare domain or subdomain, with no scheme and no path |
| `LETSENCRYPT_EMAIL` | Email address for Let's Encrypt certificates |

Never commit `.env`. It is listed in `.gitignore`.

## Deployment (Docker Compose and Caddy)

The stack has four services: SearXNG, the backend, the frontend (nginx), and Caddy. Caddy terminates TLS on ports 80 and 443, serves the frontend, and forwards `/api/*` to the backend.

1. Point a dedicated domain or subdomain at your server, and open ports 80 and 443 in the firewall.

2. Create `.env` as described above.

3. Start the stack.

   ```bash
   docker compose up -d --build
   ```

   The backend waits for SearXNG to become healthy. Caddy waits for the backend and starts after the frontend.

4. Check each layer.

   ```bash
   docker compose exec backend wget -qO- 'http://searxng:8080/search?q=test&format=json' | head -c 200
   curl -s https://search.example.com/api/health
   curl -s 'https://search.example.com/api/search?q=test&mode=web' | jq .ok
   ```

5. Open the site, run a search, and confirm in the browser's network panel that the request goes to `/api/search` and returns 200.

To update:

```bash
git pull
docker compose up -d --build
docker compose restart searxng
```

The root domain or subdomain is required. Path-based hosting such as `example.com/raiaspace` is not supported by the included Caddyfile.

## Backend API

### `GET /api/search`

Forwards a query to SearXNG and returns normalized results.

| Parameter | Required | Description |
|---|---|---|
| `q` | Yes | Search query, up to 500 characters |
| `mode` | No | `web` (default), `ai`, `images`, `videos`, `news`, `academic`, `maps`, `shopping`, `social`, `files` |
| `page` | No | Result page, from 1 to 10 (default 1) |
| `language` | No | Language code such as `en`, `id`, `es`, `ja`, or `all` |
| `time_range` | No | `day`, `week`, `month`, or `year` |
| `safesearch` | No | `0` off, `1` moderate, `2` strict |
| `filetype` | No | File extension such as `pdf`, `docx`, `txt`, or `csv` |
| `site` | No | Restrict results to one domain |
| `exclude` | No | Space-separated terms to exclude, up to 10 |
| `exact` | No | Exact phrase, added to the query |

Modes `ai`, `maps`, `shopping`, `social`, and `files` return general web results, and the response sets `"fallback": true`.

Success response:

```json
{
  "ok": true,
  "version": "0.1.6",
  "query": "example",
  "mode": "web",
  "page": 1,
  "fallback": false,
  "number_of_results": 42,
  "results": [
    {
      "title": "Example result",
      "url": "https://example.org/article",
      "snippet": "Short description",
      "domain": "example.org",
      "engine": "google",
      "publishedDate": "",
      "thumbnail": ""
    }
  ],
  "suggestions": []
}
```

Error response:

```json
{ "ok": false, "code": "timeout", "error": "The search took too long. Try again." }
```

| Code | Status | Meaning |
|---|---|---|
| `bad_request` | 400 | Missing or invalid parameter |
| `timeout` | 504 | SearXNG did not answer in time |
| `rate_limited` | 429 | SearXNG rate-limited the request |
| `unreachable` | 502 | The backend could not reach SearXNG |
| `upstream_forbidden` | 502 | SearXNG rejected the request, often because JSON output is disabled |
| `upstream_error` | 502 | SearXNG returned another HTTP error |
| `invalid_response` | 502 | SearXNG returned a response that could not be read |
| `not_found` | 404 | Unknown `/api` endpoint |
| `internal_error` | 500 | Unexpected backend error |

### `GET /api/health`

```json
{ "ok": true, "service": "raiaspace-backend", "version": "0.1.6" }
```

Docker uses this endpoint for its health check. The Settings panel uses a search request for its connection test.

## SearXNG Configuration

RaiaSpace needs JSON output from SearXNG. The included `searxng/settings.yml` enables it:

```yaml
use_default_settings: true

general:
  instance_name: "RaiaSpace"
  debug: false

server:
  bind_address: "0.0.0.0"
  port: 8080
  limiter: false
  image_proxy: true

search:
  formats:
    - html
    - json
  safe_search: 1
  autocomplete: "duckduckgo"

ui:
  default_locale: "en"
```

The secret key comes from the `SEARXNG_SECRET` environment variable, so it is not stored in this file.

After changing the file, restart SearXNG with `docker compose restart searxng`. Public SearXNG instances often disable JSON output, so use a self-hosted instance.

## Project Structure

```text
raiaspace/
├── docker-compose.yml
├── Caddyfile
├── .env.example
├── .gitignore
├── LICENSE
├── README.md
├── index.html
├── style.css
├── script.js
├── i18n.js
├── backend/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
└── searxng/
    └── settings.yml
```

`i18n.js` holds every interface string in English and Bahasa Indonesia. To add a language, copy the `en` block, translate the values, and add the language code to `SUPPORTED`.

## Keyboard Shortcuts

| Action | Shortcut |
|---|---|
| Focus the search box | Ctrl + K, or `/` when you are not typing |
| Open the shortcuts panel | Ctrl + / |
| Submit a search | Enter |
| New line in the query | Shift + Enter |
| Close a dialog or panel | Esc |
| Move through suggestions | Arrow Up and Arrow Down |
| Move between mode tabs | Arrow Left and Arrow Right |

On macOS, use Cmd in place of Ctrl.

## Troubleshooting

**Docker Compose stops with "Set SEARXNG_SECRET in .env".** A required variable is missing. Copy `.env.example` to `.env` and fill in every value.

**The page shows "Could not reach the RaiaSpace backend".** Check that the backend is running and that Caddy forwards `/api/*`:

```bash
docker compose ps
docker compose logs backend
curl https://search.example.com/api/health
```

**The page shows "The search service did not accept the request".** JSON output is probably disabled in SearXNG. Confirm that `json` is listed under `search.formats`, that the file is mounted into the container, and restart SearXNG. The command in the Deployment section should print JSON.

**Searches time out.** Some engines are slow or rate-limited. Increase `FETCH_TIMEOUT_MS`, or disable slow engines in SearXNG.

**The page uses HTTPS but the backend URL uses HTTP.** The browser blocks this. Reset the backend URL in Settings to `/api`.

**Caddy cannot get a certificate.** `DOMAIN_FRONTEND` must be a bare domain, the domain must point to this server, and ports 80 and 443 must be open.

**Voice search does not work.** The Web Speech API is not available in every browser. Use a supported browser, allow microphone access, and check the language selected in the interface.

**Results are empty.** Try a simpler query, check the safe search level, or confirm that the relevant engines are enabled in SearXNG.

## Privacy

- RaiaSpace has no user accounts, analytics, telemetry, or cookies.
- Search terms go from your browser to your backend, then to your SearXNG instance. The project does not operate a hosted backend.
- Local storage is not encrypted. Do not store secrets there.
- Local storage can be cleared by the browser, by you, by private browsing, or by extensions.
- Opening a result sends you to that website, and speech recognition may use a service provided by your browser.

## Security Notes

- Keep `FRONTEND_ORIGIN` set to the exact frontend origin if the page and the backend are on different origins.
- Keep SearXNG private. The reference deployment does not publish its port. If you expose it, apply rate limits and keep it updated.
- Keep dependencies updated, and consider rate limiting at the proxy for public deployments.
- Result links and thumbnails are accepted only when their address starts with `http://` or `https://`.

A Content Security Policy that fits this frontend:

```text
default-src 'self';
img-src 'self' data: https:;
style-src 'self' 'unsafe-inline';
script-src 'self';
connect-src 'self';
```

`style-src 'unsafe-inline'` is needed because the interface uses inline `style` attributes. Adjust `connect-src` if the backend is on another origin.

## Browser Support

| Browser | Version | Notes |
|---|---|---|
| Chrome | 90 or newer | Core search. Voice depends on the platform. |
| Edge | 90 or newer | Core search. Voice depends on the platform. |
| Firefox | 88 or newer | Core search. Speech recognition may be limited. |
| Safari | 15.4 or newer | Core search. Speech features vary. |
| Mobile browsers | Recent versions | Responsive layout. Microphone permission may be required. |

## Contributing

Contributions are welcome. Please keep these principles:

- No fake or placeholder results, and no demo mode that hides missing backend data
- No unnecessary dependencies, and no analytics or telemetry
- No secrets or private instance URLs in source files
- Keyboard access for every interactive element
- Clear error states, and responsive behavior on mobile and desktop
- Reduced-motion support

Workflow:

1. Fork the repository and create a branch.
2. Make your changes.
3. Test with a real SearXNG instance and backend.
4. Test with the backend stopped and with SearXNG stopped.
5. Test keyboard and screen-reader behavior.
6. Open a pull request.

Open an issue first for large architectural changes.

Do not commit `.env` files, SearXNG secret keys, API tokens, private instance URLs, search history, or bookmarks.

## License

RaiaSpace is released under the MIT License. See the [LICENSE](LICENSE) file. The license covers this project's code, not the content returned by search engines or websites.

## Version History

### v0.1.6 (current)

- Backend: parameters are validated, errors use stable codes, and `/api/health` replaces `/health`. Query text is no longer logged. Result links are checked for safe schemes.
- Backend: the `exact` parameter is added to the query instead of replacing it, and `filetype` now works as a query operator.
- Deployment: fixed the Docker Compose dependency syntax, the Caddy static file route, and the health check path. Added `i18n.js` to the frontend mounts.
- Frontend: interface in English and Bahasa Indonesia, a Raia AI mode with a link to the separate project, a plain background, and larger icons with 44 by 44 pixel touch targets.
- Frontend: removed image, file, and camera search, the result tabs, the Sign in buttons, and the unused Language, Region, and Safe search settings. Fixed escaping of result attributes.
- Frontend: the connection test runs only when you press Test.

### v0.1.5

- Backend and deployment: Dockerfile uses `npm install --omit=dev`, Redis removed from the stack, backend health check added, required `.env` variables fail loudly, trailing slashes trimmed.
- Backend API: `site`, `exclude`, `exact`, and `filetype` forwarded to SearXNG, `page` validated.

### v0.1.4

- Added the backend service, removed direct browser-to-SearXNG calls, added Docker Compose deployment with automatic HTTPS, and introduced a stable JSON contract.
- Added local history and bookmarks, themes, reduced-motion support, and keyboard shortcuts.

---

<div align="center">

Built for focused discovery and self-hosted search.

RaiaSpace v0.1.6

</div>
