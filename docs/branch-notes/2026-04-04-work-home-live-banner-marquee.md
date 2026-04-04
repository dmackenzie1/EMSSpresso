# Branch Note: work-home-live-banner-marquee

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Implement the next homepage iteration by replacing the static/rotating mini live-stats card with an always-scrolling standout marquee bar, expanding and refining the angled “Core productivity modules” cards to 10 total with updated humor-forward copy, and tightening the Live Stats page so it preloads 20 rows and passively streams additional rows without helper/debug text.

## Scope
- In scope: `apps/client/src/App.tsx`, `apps/client/src/styles.css`, `CHANGELOG.md`, and this branch note.
- Out of scope: pricing/science content redesign, backend persistence, route architecture changes, and external blog auto-ingestion.

## Work Log
- 16:42 UTC - Started task.
- 16:45 UTC - Completed mandatory pre-work review: `AGENTS.md`, all files under `reference/` (including `EMSS_Application_Descriptions.md`, `Initial_Chat.txt`, `EMSS_Jokes_Catalog_2026-04-04.md`, `espresso-bot-template.svg`, and `Initial_Image.png` header inspection), `README.md`, `CHANGELOG.md` (`[Unreleased]` + latest release), and recent relevant branch notes (`work-home-feature-consolidation-banner`, `work-live-stats-feed-simplify`, `work-live-stats-generator-refresh`).
- 16:47 UTC - Replaced Home mini-stat rotator with a continuous yellow marquee ticker that repeats live-stat text for never-ending horizontal scroll.
- 16:48 UTC - Updated core module inventory to 10 cards total, removed `Catalog-Backed Humor Engine`, added five new humorous EMSS-style modules, and tightened card spacing with stronger tilt variation.
- 16:49 UTC - Simplified Live Stats top card text to just “Live Admission Feed” while preserving initial 20-row load + continuous random 5–10 second streaming behavior.
- 16:50 UTC - Added changelog entries for this iteration.
- 16:52 UTC - Ran `npm run build --workspace=apps/client`; failed initially because workspace dependencies were not installed in the container.
- 16:53 UTC - Ran `npm install` at repo root to restore dependencies, then re-ran `npm run build --workspace=apps/client` successfully.
- 16:54 UTC - Attempted `npm run screenshot --workspace=apps/client`; failed because Playwright Chromium binary is not installed in this environment cache.

## What Worked
- Duplicating marquee text in a single animated track created seamless continuous ticker behavior without needing frequent React state churn.
- Reusing existing card structure while adding deterministic tilt classes made the 10-card module wall feel intentionally “free-formed” without harming readability.
- Keeping existing live-feed loading logic avoided regressions while removing only the now-unwanted helper copy.

## What Did Not Work
- Automated screenshot capture remains blocked without Playwright browser binaries (`npx playwright install`).

## Follow-ups
- Evaluate optional homepage “auto blog entries” integration path after this iteration if requested.
- If stakeholders want category-aware ticker slices, split marquee text by stat type (admission, refill, alert) in a future pass.

## Reviewer Notes
- This is a follow-up styling/behavior pass centered on homepage motion polish and live-feed presentation.
