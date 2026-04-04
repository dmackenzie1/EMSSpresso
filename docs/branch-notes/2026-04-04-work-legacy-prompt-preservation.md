# Branch Note: work-legacy-prompt-preservation

- **Date:** 2026-04-04
- **Owner:** Codex + EMSS team
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Restore and preserve the explicitly requested legacy prompt lines in `client/public/espresso-lines.jsonl` while retaining the newer EMSS-specific catalog content.

## Scope
- In scope: prompt-line ordering/content update, changelog note, branch note.
- Out of scope: UI/behavior changes, server data changes, style/layout changes.

## Work Log
- 17:18 UTC - Created branch note prior to restoring required legacy lines.
- 17:20 UTC - Reordered and restored the 10 explicitly requested legacy lines verbatim at the top of `espresso-lines.jsonl`.
- 17:21 UTC - Preserved all newer EMSS catalog lines after the legacy block to avoid losing expanded content variety.

## What Worked
- Exact-string restoration guarantees the requested lines are retained verbatim.
- Keeping legacy lines first makes quick manual verification trivial during review.

## What Did Not Work
- Prior revisions unintentionally changed the greeting variant to “EMSSpresso,” which broke strict requested wording.

## Follow-ups
- Consider tagging prompts with `legacy`/`catalog` metadata for deterministic inclusion tests.

## Reviewer Notes
- This is a targeted compatibility pass to satisfy explicit stakeholder retention requirements.
