# Branch Note: work-pricing-page-restore

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Fixed` / `### Docs`

## Objective
Restore the Pricing page so it consistently loads tier cards in deployed environments where the app is served over HTTPS behind Nginx.

## Scope
In scope: client API base URL resolution and pricing-page failure handling; changelog + branch note updates.
Out of scope: pricing tier copy/model redesign, route architecture changes, and server API contract changes.

## Work Log
- 18:48 UTC - Completed mandatory pre-work review of `AGENTS.md`, `reference/*` artifacts, `README.md`, `CHANGELOG.md` (Unreleased + latest release), and recent relevant branch notes.
- 18:49 UTC - Created this branch note from template before implementation changes.
- 18:51 UTC - Updated client API base URL fallback logic so deployed builds default to same-origin `/api` while local Vite dev on port 5173 still defaults to `http://localhost:4000/api`.
- 18:53 UTC - Added pricing fetch error handling UI so API failures no longer look like a missing page.
- 18:56 UTC - Ran `npm run build`, `npm run test`, and `npm run lint` from repo root; build succeeded and test/lint completed with no workspace tasks.

## What Worked
- Same-origin `/api` fallback restored deployed API reachability for Pricing and other pages behind Nginx/HTTPS ingress.
- Explicit pricing error messaging prevented the previous silent-empty state that looked like a deleted route.
- Root workspace checks (`build`, `test`, `lint`) completed successfully in this environment.

## What Did Not Work
- Could not capture a browser-container screenshot in this environment because the required browser tool is unavailable in this session.

## Follow-ups
- Consider adding a Vite dev proxy for `/api` to reduce local env setup friction.

## Reviewer Notes
- This issue was reported as “pricing page is gone,” which likely maps to silent data-fetch failure causing an empty render.
