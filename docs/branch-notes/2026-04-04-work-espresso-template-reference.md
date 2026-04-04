# Branch Note: work-espresso-template-reference

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** [Unreleased] / Changed, Docs

## Objective
Capture the espresso bot artwork as a reusable project reference and align the on-site bot drawing so the cup rests on the plate like the reference.

## Scope
- Included: reference asset storage under `reference/`, espresso bot SVG layout adjustments, changelog and branch-note updates.
- Out of scope: broader mascot redesigns, animation behavior, and unrelated UI copy/layout changes.

## Work Log
- 08:48 UTC - Started work and reviewed AGENTS workflow + existing client asset structure.
- 08:50 UTC - Created this branch note from the repository template before making code changes.
- 08:51 UTC - Shifted the bot cup/art group downward in `client/src/assets/espresso-bot.svg` so the cup sits on the saucer.
- 08:52 UTC - Added `reference/espresso-bot-template.svg` as the project reference copy of the updated template.
- 08:53 UTC - Updated `CHANGELOG.md` under `## [Unreleased]` with Changed/Docs entries for this work.

## What Worked
- Grouping and translating the cup artwork in the SVG provided a minimal geometry fix without reauthoring individual path coordinates.
- Storing a template copy under `reference/` gives maintainers a stable file for visual comparisons.

## What Did Not Work
- No separate uploaded image file was present in the repository, so the in-repo mascot SVG was used as the reference template source.

## Follow-ups
- If a distinct external reference image is provided later, add it into `reference/` alongside this SVG and re-check alignment.
- Consider adding a visual regression/screenshot check for mascot alignment in future UI QA workflow.

## Reviewer Notes
- User-reported mismatch addressed by reducing the visual cup/saucer gap in the shared mascot SVG used across the app.
