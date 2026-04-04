# Branch Note: work-oss-standardization

- **Date:** 2026-04-04
- **Owner:** Codex + David MacKenzie
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` -> `### Changed`

## Objective
Standardize EMSSpresso to align with the "EMSS Standard Stack" (like `talky-bot`) while remaining 100% OSS-safe. We are migrating to NPM Workspaces, removing the live API dependencies to make the frontend a true SPA with mock data, implementing a dev SSL script, and configuring Docker to strictly use Nginx for the production build.

## Scope
- In scope: `package.json`, `apps/client`, `apps/server`, `docker-compose.yml`, `scripts/make-dev-ssl-cert.sh`, `appcompose`, `.github/workflows/ci.yml`, `nginx/default.conf`.
- Out of scope: Database integrations, OAuth2-Proxy, internal EMSS packages.

## Work Log
- 16:30 UTC - Started work and completed mandatory pre-work review of `AGENTS.md`, `reference/*`, `README.md`, and `CHANGELOG.md`.
- 16:35 UTC - Created NPM Workspaces (`apps/client` and `apps/server`) and root `package.json`.
- 16:40 UTC - Migrated `data.js` and `index.js` logic into `apps/client/src/data/mockData.ts` and `apps/client/src/services/simulator.ts`.
- 16:50 UTC - Updated `api.ts` to use frontend `simulator.ts`, eliminating `fetch` calls to `localhost:4000`.
- 16:55 UTC - Rewrote `docker-compose.yml`, configured `nginx/default.conf`, and constructed multi-stage `apps/client/Dockerfile` to compile and host static assets via Nginx.
- 17:05 UTC - Integrated `zod` for `import.meta.env` validation matching the internal `@emss/make-dotenv` behavior without actual proprietary dependencies.
- 17:15 UTC - Overhauled `README.md` to document the new `appcompose` topology and the removal of the API requirements.

## What Worked
- Porting the robust new live-stats generator into a pure frontend React SPA cleanly decoupled the app from the legacy Express server without sacrificing the detailed telemetry.
- Building the Nginx container natively inside `apps/client/Dockerfile` with a multi-stage approach allowed us to discard the server container and directly simulate the FIT production environment structure.

## What Did Not Work
- Attempting to completely delete `apps/server` was skipped. It was retained as an isolated workspace simply for historical reference and future scalability if a real API is ever required again.

## Follow-ups
- If EMSSpresso is ever hosted on a subpath (e.g., `eegitlab.fit.nasa.gov/emss/espresso`), the `apps/client/vite.config.ts` will need its `base` parameter configured properly.

## Reviewer Notes
- This branch fully converts EMSSpresso into an NPM workspace monorepo. It operates securely with mock data inside the browser and runs locally on Nginx via `docker compose`.
