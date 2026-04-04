# EMSSpressoBot ☕🤖

EMSSpressoBot is a playful, polished fake SaaS platform for **mission-critical caffeine optimization**. It is designed as an April Fools-style internal demo with real product-site quality.

## Stack

- **Frontend:** React + TypeScript + Vite + Tailwind
- **Backend:** Node + Express mock API
- **Infrastructure:** Docker + docker-compose

## Project Structure

- `client/` React frontend
- `server/` Express API backend
- `docker-compose.yml` full stack orchestrator
- `.env.example` sample env vars

## Run with Docker

```bash
docker-compose up --build
```

Services:

- Frontend: http://localhost:5173
- Backend API: http://localhost:4000/api

## Local Dev (without Docker)

### Backend

```bash
cd server
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

### Development screenshots

You can capture local UI screenshots with Playwright:

```bash
cd client
npm install
npm run screenshot:install
npm run screenshot
```

By default this captures `http://127.0.0.1:5173/` and writes to `client/screenshots/`.
Useful overrides:

- `SCREENSHOT_URL` (default `http://127.0.0.1:5173`)
- `SCREENSHOT_PATH` (default `/`)
- `SCREENSHOT_DIR` (default `screenshots`)
- `SCREENSHOT_FULL_PAGE` (`true` by default; set to `false` for viewport-only)
- `SCREENSHOT_DELAY_MS` (default `1000`)

Example:

```bash
SCREENSHOT_PATH=/pricing SCREENSHOT_DIR=artifacts/screens npm run screenshot
```


## Documentation & Change Management

To help us *learn from our history*, this repository now uses a lightweight documentation workflow for every Codex-assisted change:

- `AGENTS.md`: repository workflow rules for documenting changes.
- `CHANGELOG.md`: high-level running log of notable changes.
- `docs/branch-notes/`: branch-level notes that capture objective, work log, what worked, what did not work, and follow-ups.
- `docs/BRANCH_NOTE_TEMPLATE.md`: starter template for new branch notes.

When opening a PR, update both the changelog and the relevant branch note so future contributors can understand decisions quickly.

Codex MRs are expected to add an `## [Unreleased]` changelog bullet that includes both the implementation summary and an explicit `Intent:` clause. A CI workflow (`.github/workflows/changelog-enforcement.yml`) checks this expectation automatically.

## Mock API Endpoints

- `GET /api/health`
- `GET /api/metrics`
- `GET /api/charts`
- `GET /api/alerts`
- `GET /api/settings`
- `GET /api/pricing`
- `GET /api/testimonials`
- `GET /api/events`
- `GET /api/live-stats?offset=0&limit=120` (high-volume random stat feed)
- `POST /api/action/panic` (What Is Going On?)
- `POST /api/action/espresso` (I Need Espresso)

## Feature Highlights

- Multi-page product experience with routing
- Space-poster visual theme inspired by mission dashboard artwork
- Rich dashboard with operational cards and charts
- Big action buttons: **What Is Going On?** and **I Need Espresso**
- Panic modal and espresso dispatch animation
- Recurring Animal Espresso-Bot avatar on every page + overactive bouncing encouragement coach asking for more coffee
- Settings controls and max caffeine signature slider
- Pricing tiers, FAQ, science cards, testimonial stories
- Dedicated Live Stats page with never-ending random mission telemetry
- EspressoBot phrase pack loaded from `client/public/espresso-lines.jsonl` with random cute coach chatter and long-session jitter mode

## Environment Variables

Use `.env.example` as reference:

- `VITE_API_BASE_URL`
- `PORT`
