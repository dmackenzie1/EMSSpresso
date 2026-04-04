# Branch Note: work-footer-add-emsspressobot

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Added` / `### Docs`

## Objective
Add a footer call-to-action on every page for adding EMSSpressoBot to external pages, linked to a dedicated in-app setup page with copy/paste and script-include integration instructions.

## Scope
- In scope: footer link update in shared layout, new route/page with install snippets, changelog/branch-note updates.
- Out of scope: publishing hosted script endpoints, bot runtime behavior changes, backend API changes.

## Work Log
- 19:00 UTC - Completed mandatory pre-work review (`AGENTS.md`, `reference/*`, `README.md`, `CHANGELOG.md`, and relevant branch notes for prior bot loader work).
- 19:00 UTC - Created this branch note from template before implementation.
- 19:02 UTC - Updated shared footer in `Layout.tsx` to add a persistent CTA link text (`'add EMSSPressobot' to your own page.`) that routes to a dedicated setup page.
- 19:05 UTC - Added `AddEmsspressobot` page and route with two integration options: script tag include and console copy/paste loader.
- 19:06 UTC - Added `CHANGELOG.md` entries under `Added` and `Docs` for this feature/documentation pass.
- 19:07 UTC - Verified with root workspace checks: `npm run build`, `npm run lint`, and `npm run test`.

## What Worked
- Shared footer placement in `Layout` ensured the CTA appears on every route without duplicating code.
- Reusing the existing raw-GitHub loader pattern from prior docs made setup instructions consistent with repository conventions.
- Build/lint/test workspace commands completed successfully in this environment.

## What Did Not Work
- Screenshot capture via browser-container tooling was not attempted because that tool is unavailable in this execution environment.

## Follow-ups
- Optionally host a stable public script URL (e.g., GitHub Pages/CDN) so users do not need to substitute owner/repo/branch placeholders.

## Reviewer Notes
- This request extends existing bot-loader docs with a clearer in-product CTA and dedicated setup page.
