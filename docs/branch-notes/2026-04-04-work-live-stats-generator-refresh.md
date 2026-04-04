# Branch Note: work-live-stats-generator-refresh

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Redesign live stats so feed items feel human-relatable (named people + actions + mission groups), and support large-scale dynamic generation with an initial short list plus steady incoming updates.

## Scope
- In scope: `server/src/index.js`, `client/src/App.tsx`, `client/src/services/api.ts`, changelog entry, and this branch note.
- Out of scope: route/nav redesign, pricing/features/science content changes, and backend persistence.

## Work Log
- 17:20 UTC - Started task and completed mandatory pre-work review: `AGENTS.md`, all `reference/` files, `README.md`, `CHANGELOG.md` (`Unreleased` + latest release), and relevant recent branch notes.
- 17:28 UTC - Rebuilt `/api/live-stats` generator around combinatorial fake names + EMSS/JSC-facing divisions with human-action message templates (coffee, check-ins, donations, follower updates).
- 17:33 UTC - Updated Live Stats client behavior to load 20 records initially, then stream one new record every randomized 5–10 seconds; manual button now fetches one immediate stat.
- 17:34 UTC - Ran `npm --prefix client run build` and `node --check server/src/index.js` successfully.
- 17:35 UTC - Attempted `npm --prefix client run screenshot`; failed because Playwright browser binaries are not installed in this environment.

## What Worked
- Large first/last-name arrays multiplied together created thousands of distinct fake names without external dependencies.
- Pattern-based stat sentence templates produced varied, relatable human updates while preserving existing type/zone/trend schema.
- Switching from a fixed interval to randomized recursive timeouts cleanly matched the requested 5–10 second drip behavior.

## What Did Not Work
- Automated screenshot capture could not run because local Playwright Chromium binaries are missing.

## Follow-ups
- Consider page-context weighted stat categories (e.g., more Logs-style entries when browsing Science/operations sections).

## Reviewer Notes
- This branch is focused on live-stats realism/scale and feed pacing behavior.
