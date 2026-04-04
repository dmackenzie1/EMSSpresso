# Branch Note: work-live-stats-emsspresso-autofill

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Fixed` / `### Docs`

## Objective
Ensure the Live Stats page always auto-populates with ~20 generated EMSSpresso stats on page load, then continues appending one new generated stat every 5–10 seconds without depending on an external admissions-style API feed.

## Scope
- In scope: `apps/client/src/pages/LiveStats.tsx`, `CHANGELOG.md`, and this branch note.
- Out of scope: simulator phrase catalog redesign, non-live-stats pages, deployment topology, and server endpoints.

## Work Log
- 20:35 UTC - Started task and completed mandatory pre-work review: `AGENTS.md`, all `reference/` files, `README.md`, `CHANGELOG.md` (`Unreleased` + latest release), and relevant live-stats branch notes (`2026-04-04-work-live-stats-feed-simplify.md`, `2026-04-04-work-live-stats-generator-refresh.md`).
- 20:40 UTC - Reworked Live Stats page to generate 20 initial rows directly from simulator data at mount-time and schedule one appended generated stat every randomized 5–10 seconds.
- 20:42 UTC - Updated feed header label to “Live EMSSpresso Feed” to align with stakeholder direction that this is not an admissions feed.
- 20:43 UTC - Added changelog `Unreleased` entries under `Fixed` and `Docs` for this behavior fix and branch-note paper trail.
- 20:44 UTC - Ran `npm run build --workspace=apps/client` successfully.

## What Worked
- Reusing `buildRandomStat` directly in the page removed runtime dependency on `VITE_API_BASE_URL` / server availability for this feed.
- Seeding 20 rows synchronously on mount guarantees the table is populated immediately when the route opens.
- Retaining randomized recursive timeout scheduling preserved the intended 5–10 second “one more stat arrives” cadence.

## What Did Not Work
- Did not capture a browser screenshot because the required `browser_container` tool is not available in this execution environment.

## Follow-ups
- Confirm whether we want persisted feed continuity across page reloads (e.g., localStorage seed offset) or intentionally fresh generation each visit.

## Reviewer Notes
- This is a targeted behavior fix to make live feed generation self-contained and deterministic for EMSSpresso UX.
