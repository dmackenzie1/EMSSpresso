# Branch Note: work-token-placeholders

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → Docs

## Objective
Add safe, explicit placeholders for local personal tokens (e.g., GitLab PAT and Claude token) without checking real secrets into version control.

## Scope
In scope: `.env.example`, `README.md` environment docs, `CHANGELOG.md`, and this branch note.
Out of scope: app runtime token usage and server/client auth behavior.

## Work Log
- 16:10 UTC - Started branch note from template.
- 16:11 UTC - Completed mandatory pre-work review of `AGENTS.md`, all `reference/` files, `README.md`, `CHANGELOG.md` (`[Unreleased]` + latest release), and recent relevant notes in `docs/branch-notes/`.
- 16:13 UTC - Added placeholder token keys to `.env.example` and documented `.env.local` usage in `README.md`.
- 16:14 UTC - Added `CHANGELOG.md` unreleased Docs entry with explicit intent.

## What Worked
- `.env.example` now advertises optional token placeholders without assigning values, which keeps secrets out of version control by default.
- `README.md` now points contributors to `.env.local` for local personal-token storage, matching current `.gitignore` behavior.

## What Did Not Work
- None so far.

## Follow-ups
- If tokens become runtime requirements, wire them through validated env config and keep names consistent with this placeholder convention.

## Reviewer Notes
- This is a docs/config hygiene pass to prevent accidental secret commits while making local setup clearer.
