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

## What Worked
- TBD

## What Did Not Work
- TBD

## Follow-ups
- TBD

## Reviewer Notes
- This branch fully converts EMSSpresso into an NPM workspace monorepo.
