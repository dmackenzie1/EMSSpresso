# Branch Note: work-espresso-bot-more-sayings

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Add roughly 100 additional humorous EMSSpressoBot sayings so both the in-app website bot phrases and the externally embeddable script have a much larger rotating dialogue pool.

## Scope
- In scope: `apps/client/public/espresso-lines.jsonl`, hosted/public portable script sayings, utility script sayings, changelog entry, and this branch note.
- Out of scope: mascot SVG redesign, movement behavior changes, route/page structure changes.

## Work Log
- 20:15 UTC - Completed mandatory pre-work review (`AGENTS.md`, all `reference/*`, `README.md`, `CHANGELOG.md` unreleased + latest release section, and recent relevant branch notes).
- 20:16 UTC - Created this branch note from template before implementation changes.
- 20:23 UTC - Expanded `apps/client/public/espresso-lines.jsonl` with 100+ additional humorous lines so on-site bot chatter has a larger rotation set.
- 20:25 UTC - Expanded sayings arrays in both `apps/client/public/emsspressobot.js` (hosted script) and `utils/emsspressobot.js` (utility copy) so externally included script users get matching phrase density.
- 20:28 UTC - Added `CHANGELOG.md` unreleased bullets (`Changed`, `Docs`) and ran syntax/build checks.

## What Worked
- Reusing one generated sayings set for both script copies kept hosted and utility variants aligned.
- Keeping sayings mission-safe and tool-specific (Talky-Bot/CODA/Maestro/AEGIS/Logs) preserved existing tone while increasing variety significantly.

## What Did Not Work
- Attempted to validate `reference/Initial_Image.png` with Pillow, but Pillow is not installed in this environment; switched to a lightweight PNG-header parser for pre-work verification.

## Follow-ups
- Consider generating shared sayings from one canonical source so the website and portable script cannot drift.

## Reviewer Notes
- User requested “maybe 100 more sayings” specifically for both the webpage experience and the embeddable script.
