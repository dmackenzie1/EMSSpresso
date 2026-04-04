# Branch Note: work-hide-wrappers-nav

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Temporarily remove Wrappers from the visible product navigation and route surface because external wrapper targets are currently non-functional.

## Scope
- In scope: `apps/client/src/App.tsx`, `apps/client/src/constants/navigation.ts`, `CHANGELOG.md`, and this branch note.
- Out of scope: deleting wrapper implementation files, changing destination URLs, or adding replacement integrations.

## Work Log
- 18:04 UTC - Started task.
- 18:04 UTC - Completed mandatory pre-work review: `AGENTS.md`, all files under `reference/` (`Initial_Chat.txt`, `Initial_Image.png` header/dimensions check, `EMSS_Application_Descriptions.md`, `EMSS_Jokes_Catalog_2026-04-04.md`, `espresso-bot-template.svg`), `README.md`, `CHANGELOG.md` (`[Unreleased]` + latest release), and relevant wrapper branch notes (`2026-04-04-work-emss-wrapper-links.md`, `2026-04-04-work-wrappers-new-window-buttons.md`, `2026-04-04-work-wrappers-iframe-new-page.md`).
- 18:05 UTC - Removed `Wrappers` route import/registration from `App.tsx` and removed `Wrappers` from `navItems` so wrapper UI is no longer visible.
- 18:05 UTC - Updated `CHANGELOG.md` with `Changed` + `Docs` bullets for this temporary rollback.
- 18:05 UTC - Ran `npm run build --workspace=apps/client` successfully.
- 18:06 UTC - Attempted `npm run screenshot --workspace=apps/client`; failed because Playwright Chromium binary is not installed in this environment cache.

## What Worked
- Removing the nav label plus route fully hides wrapper entry points from normal UI usage without deleting wrapper implementation code.
- Existing app build remains healthy after route/nav cleanup.

## What Did Not Work
- Screenshot automation could not run because Playwright browser binaries are unavailable in this container.

## Follow-ups
- Decide whether to fully delete `Wrappers` page/components if wrappers remain unavailable long-term.

## Reviewer Notes
- This is a temporary visibility rollback intended to avoid presenting a broken path to users.
