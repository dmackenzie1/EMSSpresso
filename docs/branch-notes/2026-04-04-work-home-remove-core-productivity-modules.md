# Branch Note: work-home-remove-core-productivity-modules

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Remove the Home page "Core productivity modules" wall entirely so the landing view stays cleaner and focused on marquee + primary overview cards.

## Scope
- In scope: `apps/client/src/App.tsx`, `apps/client/src/styles.css`, `CHANGELOG.md`, and this branch note.
- Out of scope: live stats generation logic, pricing/science content, mascot behaviors, and route architecture.

## Work Log
- 17:13 UTC - Started task and completed mandatory pre-work review: `AGENTS.md`, all files under `reference/`, `README.md`, `CHANGELOG.md` (`[Unreleased]` + latest release), and recent relevant branch notes (`work-home-feature-consolidation-banner`, `work-home-live-banner-marquee`, `work-emss-product-tidbits-v2`).
- 17:14 UTC - Removed the full “Core productivity modules” section from the Home page markup and deleted the corresponding `coreFeatures` data source.
- 17:14 UTC - Removed now-unused Home feature-card CSS selectors/tilt variants so styling remains lean and aligned with active UI.
- 17:15 UTC - Ran `npm run build --workspace=apps/client`; failed initially because workspace dependencies were not installed in this container session.
- 17:15 UTC - Ran `npm install` at repo root, then re-ran `npm run build --workspace=apps/client` successfully.
- 17:16 UTC - Attempted `npm run screenshot --workspace=apps/client`; failed because Playwright Chromium binary is not present in environment cache.

## What Worked
- Cutting both data + JSX removed the entire module wall cleanly without touching marquee/highlight/live-stat logic.
- Removing orphaned CSS ensured no stale visual rules remained tied to retired module cards.

## What Did Not Work
- First build attempt failed due missing dependencies before running `npm install`.
- `npm run screenshot --workspace=apps/client` could not complete in this container because Playwright Chromium is not installed.

## Follow-ups
- If stakeholders want to reintroduce module content later, consider moving it to a secondary page or a collapsible section instead of hero-adjacent placement.

## Reviewer Notes
- This is a cleanup pass responding to direct stakeholder request to remove the full module wall from Home.
