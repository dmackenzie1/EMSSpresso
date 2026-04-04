# Branch Note: work-homepage-features-science-refresh

- **Date:** 2026-04-04
- **Owner:** Codex + user
- **Related PR:** TBD
- **Related Changelog Entry:** ## [Unreleased] → Changed/Docs

## Objective
Refresh the homepage, features page, science page, and assistant speech/position behavior to feel less rigid, more playful, and more aligned to EMSS reference material + stakeholder tone.

## Scope
Included: `client/src/App.tsx`, `client/src/styles.css`, `CHANGELOG.md`, and this branch note.
Out of scope: backend API contract changes and pricing structure redesign.

## Work Log
- 16:05 UTC - Started work and reviewed AGENTS + reference documents + existing branch notes/history.
- 16:10 UTC - Reworked homepage structure into a less rigid layout with copy-variant lines plus staggered left/center/right highlight chips to replace the old right-column infographic stack.
- 16:14 UTC - Fully rebuilt the Features page card content with richer summaries + bullet details and removed repetitive mascot tagline repetition from every card.
- 16:18 UTC - Added tier emoji/icon accents on Pricing cards while preserving pricing copy and flow.
- 16:21 UTC - Expanded Science posts with six additional entries (Artemis/JSC/night-shift/content-process themes) while retaining existing posts.
- 16:24 UTC - Updated coach bubble positioning to float above the avatar so speech no longer shifts mascot placement when messages appear.
- 16:28 UTC - Ran `npm --prefix client run build` (pass).
- 16:29 UTC - Attempted screenshot capture using `npm --prefix client run screenshot`; failed because Playwright Chromium is not installed in the environment.

## What Worked
- Rotating “lane” placement (`start/center/end`) plus slight rotation on stat chips made the homepage feel less rigid without harming readability.
- Converting Features content to summary + bullets removed repetitive copy and added concrete value per module.
- Absolute-positioning the chat bubble above the coach avatar prevented the visual jump when lines appear/disappear.
- Adding multiple new Science posts broadened the long-form page and preserved the humorous EMSS voice.

## What Did Not Work
- Automated screenshot generation is still blocked by missing Playwright browser binaries in this container.

## Follow-ups
- Pick one preferred homepage ecosystem-variant line (or keep all as a rotating/AB pool).
- Consider replacing emoji pricing icons with bespoke SVG iconography in a future visual polish pass.
- Optional next pass: tune lane rotations responsively for very narrow mobile widths.

## Reviewer Notes
- This pass is intentionally content/layout heavy and focused on user-facing tone/scanability.
