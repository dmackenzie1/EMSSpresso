# Branch Note: work-wrappers-iframe-new-page

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Update wrapper links so each launch opens an EMSSpresso-hosted page in a new tab (keeping avatar/site shell) with the destination rendered in a large iframe; if popups are blocked, fall back to rendering that iframe on the current page.

## Scope
- In scope: `apps/client/src/pages/Wrappers.tsx`, `CHANGELOG.md`, and this branch note.
- Out of scope: upstream site iframe/CSP policy changes, auth/session fixes for wrapped tools, or navigation redesign outside Wrappers.

## Work Log
- 17:55 UTC - Started task.
- 17:56 UTC - Completed mandatory pre-work review: `AGENTS.md`, all files under `reference/` (`EMSS_Application_Descriptions.md`, `EMSS_Jokes_Catalog_2026-04-04.md`, `Initial_Chat.txt`, `espresso-bot-template.svg`, and `Initial_Image.png` dimensions/header), `README.md`, `CHANGELOG.md` (`[Unreleased]` + latest release), and relevant recent branch notes (`2026-04-04-work-emss-wrapper-links.md`, `2026-04-04-work-wrappers-new-window-buttons.md`).
- 17:58 UTC - Updated Wrappers button behavior to open `/wrappers?site=<slug>` in a new tab so EMSSpresso shell/avatar remain visible while iframe content loads in that tab.
- 17:59 UTC - Added popup-blocked fallback that sets the same `site` query parameter in the current page, rendering the iframe inline.
- 18:00 UTC - Styled embedded iframe container to occupy most of the viewport width and ~78% viewport height for near full-page viewing.
- 18:00 UTC - Updated changelog with Changed/Docs bullets for this wrapper behavior pass.

## What Worked
- Launching a same-origin wrapper route in a new tab preserves existing site shell and mascot behavior without extra routing complexity.
- Query-parameter based selection gives simple deep-linking and supports both new-tab and same-tab fallback.
- Popup-blocked detection via `window.open` return value provided a direct fallback path.

## What Did Not Work
- Opening third-party URLs directly in a new tab cannot keep the EMSSpresso avatar visible; wrapper route was needed to preserve shell.

## Follow-ups
- Optionally show a small message when a wrapped site blocks iframe embedding due to `X-Frame-Options`/CSP.
- Consider a “Close wrapper” or “Back to launch buttons” affordance when a site is active.

## Reviewer Notes
- This pass prioritizes stakeholder behavior: new-page wrapper first, same-page near-full-width iframe fallback second.
