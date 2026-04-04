# Branch Note: work-wrappers-new-window-buttons

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Update the Wrappers page to a simplified launchpad that opens target tools in a new browser window/tab with minimal UI: only quick buttons (e.g., CODA, TalkyBot), no extra descriptive copy.

## Scope
- In scope: `apps/client/src/pages/Wrappers.tsx`, `CHANGELOG.md`, and this branch note.
- Out of scope: destination URL changes, backend link management, auth/session behavior, or iframe-based wrapper embedding.

## Work Log
- 17:45 UTC - Started task.
- 17:45 UTC - Completed mandatory pre-work review: `AGENTS.md`, all files under `reference/` (`EMSS_Application_Descriptions.md`, `EMSS_Jokes_Catalog_2026-04-04.md`, `Initial_Chat.txt`, `espresso-bot-template.svg`, and `Initial_Image.png` header + dimensions), `README.md`, `CHANGELOG.md` (`[Unreleased]` + latest release), and relevant recent branch note (`2026-04-04-work-emss-wrapper-links.md`).
- 17:46 UTC - Replaced Wrappers page card/iframe layout with direct launcher buttons that open each wrapped site in a new window/tab via user-initiated clicks.
- 17:46 UTC - Updated `CHANGELOG.md` with `Changed` + `Docs` bullets for this wrapper-launcher simplification pass.
- 17:46 UTC - Ran `npm run build --workspace=apps/client`; first attempt failed because dependencies were not installed in this environment.
- 17:46 UTC - Ran `npm install` (repo root) and re-ran `npm run build --workspace=apps/client` successfully.
- 17:46 UTC - Attempted `npm run screenshot --workspace=apps/client`; failed because Playwright Chromium binary is not installed in environment cache.

## What Worked
- A direct `window.open(..., '_blank')` launcher model satisfied the request for “new window” behavior with minimal JSX.
- Reusing existing `btn-primary` styling kept the page visually consistent while removing all descriptive clutter.
- Installing dependencies restored local build validation in this environment.

## What Did Not Work
- Screenshot automation could not run because Playwright browser binaries are not present in this container.

## Follow-ups
- Consider grouping buttons by product family if link count grows.
- Optionally add per-button iconography only if stakeholders request more visual affordance.

## Reviewer Notes
- This pass intentionally removes iframe embedding and explanatory copy per stakeholder direction to keep Wrappers as a fast launcher.
