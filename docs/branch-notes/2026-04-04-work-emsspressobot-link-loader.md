# Branch Note: work-emsspressobot-link-loader

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Docs` / `### Added`

## Objective
Provide a concrete “link-based” way for users to load EMSSpressoBot on their own pages using JavaScript from this repository.

## Scope
- In scope: add usage documentation with a direct raw-file loader snippet and optional bookmarklet generation helper.
- Out of scope: hosting infrastructure changes or package publishing.

## Work Log
- 18:49 UTC - Re-ran mandatory pre-work review (`AGENTS.md`, `reference/*`, `README.md`, `CHANGELOG.md`, and recent bot branch notes).
- 18:50 UTC - Created this branch note prior to implementation.
- 18:52 UTC - Added a README section with a raw-GitHub URL console loader snippet and bookmarklet-string helper for easier “link-based” bot usage.
- 18:53 UTC - Added changelog documentation entry for the loader guidance.

## What Worked
- A fetch+eval loader snippet keeps usage dead-simple and requires no build/install step.
- Including a bookmarklet helper makes repeated launches easier for non-technical demos.

## What Did Not Work
- Could not provide a concrete final URL because this local repo has no configured Git remote in the environment.

## Follow-ups
- Add a published static endpoint (GitHub Pages/CDN) if repo URL becomes stable.

## Reviewer Notes
- This pass is focused on user enablement/docs so others can run the bot by URL.
