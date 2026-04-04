# Branch Note: work-app-tsx-refactor

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed` / `### Docs`

## Objective
Refactor the monolithic `apps/client/src/App.tsx` into smaller feature-focused modules while preserving existing behavior and styling.

## Scope
In scope: client-side code organization for app shell/pages/shared constants, route composition updates, and changelog/branch-note documentation updates.
Out of scope: visual redesigns, copy rewrites, API contract changes, and server-side behavior changes.

## Work Log
- 17:34 UTC - Completed mandatory pre-work review of `AGENTS.md`, all `reference/` files (including binary PNG signature/size verification), `README.md`, `CHANGELOG.md` (Unreleased + latest release), and recent relevant branch notes.
- 17:35 UTC - Created branch note from template before implementation changes.
- 17:40 UTC - Split `App.tsx` concerns into dedicated modules: shared `Layout`, `OveractiveCoach`, `Card`, individual route pages, utility functions, constants, and science-post data.
- 17:43 UTC - Ran client build and hit dependency/tooling errors because workspace dependencies were not installed in the current environment.
- 17:45 UTC - Installed workspace dependencies from repository root with `npm install`.
- 17:46 UTC - Re-ran client production build successfully to confirm the refactor compiles and bundles.
- 17:47 UTC - Updated `CHANGELOG.md` with refactor + intent entry.

## What Worked
- Decomposing by feature/page preserved existing UI behavior while substantially reducing file size and complexity in `App.tsx`.
- Extracting static content/constants (science posts, wrapped site registry, navigation labels) removed noisy data blocks from route composition.
- Shared helper extraction (`useBlip`, timestamp/JSONL parsing utilities) prevented logic duplication across components.

## What Did Not Work
- Initial build attempt failed in this container because dependencies were not installed yet.

## Follow-ups
- Consider adding barrel exports (`components/index.ts`, `pages/index.ts`) if import surfaces continue growing.
- Add focused component-level tests for high-churn modules (`OveractiveCoach`, `LiveStats`) to lock behavior during future refactors.

## Reviewer Notes
- This pass intentionally changes code organization only; product copy, visuals, and route behavior were kept intact.
