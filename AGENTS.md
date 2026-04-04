# AGENTS.md

This repository keeps a permanent paper trail for every Codex-assisted change.

## Goal
Every meaningful change should be easy to understand later by reading:
1. `CHANGELOG.md` (what changed), and
2. a branch brief in `docs/branch-notes/` (why it changed, what failed, what is next).

## Required workflow for Codex changes
When making code or docs updates on a branch:

1. **Before coding:** complete the pre-work review checklist in `docs/CODEX_PREWORK_CHECKLIST.md`, then create a branch note from `docs/BRANCH_NOTE_TEMPLATE.md`.
2. **During coding:** update the branch note with key decisions and failed attempts.
3. **Before commit:** add a new changelog entry in `CHANGELOG.md` under `## [Unreleased]`.
4. **At commit time:** ensure commit message matches the branch note summary.
5. **At PR time:** include links to the changelog entry and branch note.

## Mandatory pre-work review (every new bugfix/feature/docs task)
Before touching implementation files, Codex must review and explicitly acknowledge:

1. `AGENTS.md` (this file),
2. all files under `reference/`,
3. `README.md`,
4. `CHANGELOG.md` (`## [Unreleased]` and latest release sections),
5. the most recent relevant files in `docs/branch-notes/`.

This is required for every new branch task (including follow-up fixes) so work stays aligned with historical decisions and reference ground truth.

## Changelog rules
- Keep entries short and useful.
- For every Codex MR, add at least one new bullet under `## [Unreleased]` that states both **what changed** and **intent** (`Intent: ...`).
- Use categories:
  - `Added`
  - `Changed`
  - `Fixed`
  - `Docs`
  - `Chore`
- Focus on user-visible and maintainer-visible impact.

## Branch note rules
- File path: `docs/branch-notes/YYYY-MM-DD-<short-branch-name>.md`
- Must include:
  - Objective
  - Scope
  - Work log (timestamped)
  - What worked
  - What did not work
  - Follow-ups / next experiments

## Scope
These instructions apply to the full repository.
