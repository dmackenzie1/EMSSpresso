# Branch Note: work-home-feature-consolidation-banner

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** ## [Unreleased] → Changed/Docs

## Objective
Consolidate the six feature cards onto the Home page in a tighter grid, retire the dedicated Features route/page from navigation flow, and add a lightweight rotating live-stats banner at the top of Home using existing live-stats data.

## Scope
Included: `apps/client/src/App.tsx`, `apps/client/src/styles.css`, `CHANGELOG.md`, and this branch note.
Out of scope: backend live-stats generation changes and full Live Stats page redesign.

## Work Log
- 18:10 UTC - Started task and completed mandatory pre-work review: `AGENTS.md`, all files in `reference/`, `README.md`, `CHANGELOG.md` (`[Unreleased]` + latest release), and relevant recent branch notes.
- 18:14 UTC - Removed Features from primary nav, migrated the six core feature boxes into a tighter 2/3-column grid on Home, and kept `/features` as a compatibility alias that now renders Home.
- 18:17 UTC - Added a lightweight “Mini Live Stats” banner at the top of Home that fetches two rows from existing `/api/live-stats` output and rotates their message text.
- 18:20 UTC - Ran `npm install` + `npm run build --workspace=apps/client` successfully.
- 18:21 UTC - Attempted `npm run screenshot --workspace=apps/client`; failed due missing Playwright Chromium binary in this environment.

## What Worked
- Consolidating the feature content into compact cards on Home made all six modules visible without requiring a separate click-through page.
- Pulling banner lines from existing live-stats API data delivered “same text as live stats” behavior without backend changes.
- Keeping `/features` routed to Home avoided hard-breaks for old links while effectively retiring the dedicated page.

## What Did Not Work
- Automated screenshot capture is still blocked by unavailable Playwright browser binaries in the container.

## Follow-ups
- Optional next pass: surface two live lines at once in the banner (current implementation rotates one at a time for readability).
- Consider retiring the `/features` compatibility alias after any external links/bookmarks are updated.

## Reviewer Notes
- Preserve Live Stats page for full feed; only add minor top-of-home banner preview in this change.
