# EMSSpressoBot ☕🤖

EMSSpressoBot is a playful, polished fake SaaS platform for **mission-critical caffeine optimization**. It is designed as an April Fools-style internal demo with real product-site quality.

As of April 2026, EMSSpresso uses an OSS-safe three-container deployment stack: **Nginx reverse proxy + client + server**. This keeps a programmatically managed server-side component available for key-backed workflows (for example, future LLM/blog automation) while preserving open-source safety (no proprietary EMSS internal packages or API keys).

## Stack

- **Frontend:** React 19 + TypeScript + Vite 8 + Tailwind CSS
- **Data:** Embedded Mock Simulator (Client-side logic)
- **Infrastructure:** Docker + Nginx (Production Simulation) + `appcompose`

## Project Structure (NPM Workspaces)

- `apps/client/`: The React frontend application (SPA).
- `apps/server/`: Express API service used in Docker deployment for server-side integrations/workflows.
- `scripts/`: Development scripts (e.g., local SSL cert generation).
- `nginx/`: Nginx reverse-proxy configuration for Docker.
- `docker-compose.yml`: Full stack orchestrator simulating the FIT environment.
- `appcompose`: EMSS-style shortcut wrapper for `docker compose`.

## Run with Docker (Production Simulation)

Docker runs a three-service stack where Nginx proxies requests to both the client and server containers, simulating FIT-style reverse proxy deployment while keeping server-side extensibility.

```bash
./appcompose dev build
./appcompose dev up -d
```

Services:
- Nginx Reverse Proxy: `https://localhost` (Port 443) and `http://localhost` (Port 80)
- Client App: internal container behind Nginx
- Server API: internal container behind Nginx (`/api/*`)

## Local Dev (without Docker)

For day-to-day development, use the Vite dev server with Hot Module Reloading (HMR).

### 1. Setup Local HTTPS Certificates
EMSS applications run over HTTPS locally. Run the included script to generate trusted local certificates using `mkcert` (or an `openssl` fallback):

```bash
./scripts/make-dev-ssl-cert.sh
```

### 2. Start the Frontend

```bash
npm install
npm run dev
```
The Vite dev server will start at `https://localhost:5173`.

### Development screenshots

You can capture local UI screenshots with Playwright:

```bash
cd apps/client
npm run screenshot:install
npm run screenshot
```

By default this captures `https://127.0.0.1:5173/` and writes to `apps/client/screenshots/`.
Useful overrides:
- `SCREENSHOT_URL` (default `https://127.0.0.1:5173`)
- `SCREENSHOT_PATH` (default `/`)
- `SCREENSHOT_DIR` (default `screenshots`)
- `SCREENSHOT_FULL_PAGE` (`true` by default; set to `false` for viewport-only)
- `SCREENSHOT_DELAY_MS` (default `1000`)

Example:
```bash
SCREENSHOT_PATH=/pricing SCREENSHOT_DIR=artifacts/screens npm run screenshot --workspace=apps/client
```

## Run EMSSpressoBot on Any Page (Console Loader)

Paste this into a browser DevTools console to load the standalone bot script from this repository:

```js
(() => {
  const url = "https://raw.githubusercontent.com/<owner>/<repo>/<branch>/utils/emsspressobot.js";
  fetch(url)
    .then((r) => r.text())
    .then((code) => (0, eval)(code));
})();
```

Replace `<owner>`, `<repo>`, and `<branch>` with your GitHub values.

Optional bookmarklet-string helper (run once in console, then paste the copied output as a bookmark URL):

```js
const u = "https://raw.githubusercontent.com/<owner>/<repo>/<branch>/utils/emsspressobot.js";
copy(`javascript:(()=>fetch('${u}').then(r=>r.text()).then(code=>(0,eval)(code)))()`);
```

## Documentation & Change Management

To help us *learn from our history*, this repository uses a lightweight documentation workflow for every Codex-assisted change:

- `AGENTS.md`: repository workflow rules for documenting changes.
- `CHANGELOG.md`: high-level running log of notable changes.
- `docs/branch-notes/`: branch-level notes that capture objective, work log, what worked, what did not work, and follow-ups.
- `docs/BRANCH_NOTE_TEMPLATE.md`: starter template for new branch notes.

When opening a PR, update both the changelog and the relevant branch note so future contributors can understand decisions quickly.

Codex MRs are expected to add an `## [Unreleased]` changelog bullet that includes both the implementation summary and an explicit `Intent:` clause. A CI workflow (`.github/workflows/changelog-enforcement.yml`) checks this expectation automatically.

## Mock Data & Simulator

The app uses a sophisticated frontend simulator (`apps/client/src/services/simulator.ts`) instead of a backend API. It powers:
- The never-ending Live Stats feed (generates thousands of combinatorial fake EMSS names and zones).
- Dashboard metrics and charts.
- The "Panic" and "Espresso" dispatch modals.

## Feature Highlights

- Multi-page product experience with routing.
- Space-poster visual theme inspired by mission dashboard artwork.
- Rich dashboard with operational cards and charts.
- Big action buttons: **What Is Going On?** and **I Need Espresso**.
- Panic modal and espresso dispatch animation.
- Recurring Animal Espresso-Bot avatar on every page + overactive bouncing encouragement coach asking for more coffee.
- Pricing tiers, Science journal cards, and testimonial stories.
- Dedicated Live Stats page with never-ending random mission telemetry.
- EspressoBot phrase pack loaded from `apps/client/public/espresso-lines.jsonl` with random cute coach chatter and EMSS application puns (Maestro, CODA, AEGIS, Logs, Talky-Bot).

## Environment Variables

Environment variables are validated at build/startup using Zod in `apps/client/src/env.ts`. This provides crash-early safety mimicking the internal `@emss/make-dotenv` package.

Currently, no mandatory `.env` variables are required to run the frontend SPA locally.

If you want local placeholders for personal tokens, keep them local-only (for example in `.env.local`, which is gitignored):

```bash
GITLAB_PERSONAL_ACCESS_TOKEN=
CLAUDE_PERSONAL_ACCESS_TOKEN=
```

Do **not** commit real personal access tokens to this repository.
