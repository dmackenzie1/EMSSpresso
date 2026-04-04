# Branch Note: work-live-stats-feed-simplify

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Simplify the Live Stats page copy and behavior so it reads as an admission stats feed, removes offset/manual controls, and continuously streams entries with clear positive vs negative coffee-oriented signals.

## Scope
- In scope: `apps/client/src/App.tsx`, `apps/client/src/services/simulator.ts`, `CHANGELOG.md`, and this branch note.
- Out of scope: route architecture, pricing/science/features content, server persistence, and non-live-stats UI redesign.

## Work Log
- 18:05 UTC - Started task and completed mandatory pre-work review: `AGENTS.md`, all `reference/` files, `README.md`, `CHANGELOG.md` (`Unreleased` + latest release), and recent relevant branch notes (including `2026-04-04-work-live-stats-generator-refresh.md`).
- 18:09 UTC - Simplified Live Stats card copy/title, removed offset display and manual "Load 1 now" button, and kept timed streaming behavior with automatic feed scrolling to newest row.
- 18:13 UTC - Updated simulator delta generation so coffee-positive events score positive and "needs/out of coffee" events score negative, and refreshed affected message templates.
- 18:16 UTC - Initial `npm run build --workspace=apps/client` failed due missing local dependencies; installed workspace packages via `npm install`.
- 18:20 UTC - Re-ran `npm run build --workspace=apps/client` successfully for verification.
- 18:21 UTC - Attempted screenshot capture via `npm run screenshot --workspace=apps/client`; failed because Playwright browser binaries are not installed in the environment cache.

## What Worked
- Removing manual controls/offset text reduced clutter while preserving the underlying stream loop.
- Pattern-aligned delta mapping produced deterministic positive/negative trends that match message wording.
- Auto-scrolling the feed container on updates supports the "never-ending live scrolling" behavior expectation.

## What Did Not Work
- Screenshot automation still cannot run until Playwright Chromium binaries are installed (`npx playwright install`).

## Follow-ups
- Validate whether future feed versions should expose pause/resume controls for long monitoring sessions.

## Reviewer Notes
- This branch is a focused follow-up refinement to the live-stats UX/content behavior requested in review feedback.
