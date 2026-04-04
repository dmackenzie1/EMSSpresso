# Branch Note: work-live-stats-feed-simplify

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Simplify the Live Stats page copy/controls into a passive admission feed experience, while keeping continuous streaming behavior and making coffee state cues consistently positive/negative.

## Scope
- In scope: `client/src/App.tsx`, `server/src/index.js`, `CHANGELOG.md`, and this branch note.
- Out of scope: route architecture, dashboard/pricing/science content, backend persistence.

## Work Log
- 18:05 UTC - Started task and completed mandatory pre-work review: `AGENTS.md`, every `reference/` file, `README.md`, `CHANGELOG.md` (`Unreleased` + latest release), and recent relevant branch notes.
- 18:10 UTC - Simplified Live Stats panel copy to “Admission Stats Feed,” removed next-offset details, and removed the manual “Load 1 now” button.
- 18:12 UTC - Added automatic feed container bottom-scroll behavior so new rows keep the view moving like a live stream.
- 18:16 UTC - Updated server stat generation so coffee-positive phrasing (latte refill / having coffee) yields positive trends while coffee-depleted phrasing (needs coffee / just finished a cup / out of coffee) yields negative trends.
- 18:19 UTC - Ran build and server syntax checks successfully.

## What Worked
- Removing local offset state simplified the live feed component while preserving 5–10 second randomized streaming.
- Pattern-based delta polarity in the API made message sentiment and trend direction consistent without changing response shape.

## What Did Not Work
- Browser-container screenshot tooling is unavailable in this environment, so a fresh UI screenshot could not be captured here.

## Follow-ups
- Validate whether the feed should hard-pin to bottom while users scroll older rows, or only auto-scroll when already near bottom.

## Reviewer Notes
- This pass intentionally removes manual controls in favor of background feed behavior.
