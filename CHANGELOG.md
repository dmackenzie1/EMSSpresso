# Changelog

All notable changes to this project should be documented in this file.

The format is based on Keep a Changelog and follows simple semver-style sections.

## [Unreleased]

### Fixed
- Hardened `/api/live-stats` query handling to clamp invalid or negative `offset`/`limit` values before generating stats. Intent: prevent unstable API behavior from malformed query parameters.
- Cleared pending assistant message/sip timeouts in `App.tsx` effect cleanups to prevent post-unmount state updates during rapid navigation. Intent: reduce flaky UI behavior from timer leaks.
- Updated nav route slug generation to replace all whitespace sequences instead of only the first space. Intent: prevent malformed links if labels gain multiple spaces.

### Chore
- Added CI enforcement for pull requests via `.github/workflows/changelog-enforcement.yml` + `scripts/verify-changelog-entry.sh` to require changelog updates containing `Intent:`. Intent: guarantee every Codex MR records both what changed and why.

### Changed
- Top-aligned the “More Caffeine = More Productivity” header tagline with the EMSSpresso Bot title block and increased its display size. Intent: keep brand headline elements visually aligned and equally prominent.
- Consolidated client API/domain interfaces into `client/src/types/index.ts` and converted `api.ts` to strongly typed endpoint helpers consumed directly by `App.tsx`. Intent: reduce duplicated type definitions and eliminate unsafe response casting across views.
- Moved the primary EMSSpresso title/tagline treatment into the top header area so branding and messaging stay visible at the top of the page.
- Removed header and content frame border lines to keep the page chrome visually clean.
- Refactored the main client app view to use clearer component formatting and explicit response interfaces for dashboard, pricing, testimonials, and live stats.
- Reworked header alignment so the avatar and brand lock to the left, the “More Caffeine = More Productivity” line sits on the right, and nav links use flush underline styling without background pills.
- Tuned the assistant mascot behavior to move more slowly, rest at the bottom-left, and automatically return to that home position after 30 seconds of dodge movement.

### Fixed
- Hardened prompt JSONL parsing and async effect cleanup paths to avoid state updates after unmount.
- Stabilized live stats pagination by preventing overlapping fetch loops and stale offset drift in interval updates.
- Added missing Vite ambient type declarations so TypeScript recognizes `import.meta.env` and SVG asset imports during builds.
- Adjusted the Espresso Bot SVG geometry so the cup now visually rests on the saucer instead of hovering above it.
- Updated the assistant avatar to dodge around the screen when hovered, creating an evasive interactive mascot behavior.
- Further aligned the espresso cup artwork so it now sits directly on the plate with no visible floating gap.
- Repositioned the espresso avatar artwork within the SVG so the cup sits in the center of the saucer instead of on the rear rim. Intent: match the original reference composition and fix visible misalignment in the mascot pose.

### Docs
- Backfilled release notes from Git history so prior UI and tooling changes are visible without reading raw commit logs.
- Added a branch note documenting assumptions used to reconstruct release boundaries and the reported historical HEAD-loss context.
- Added `reference/espresso-bot-template.svg` as a reusable mascot template reference for future artwork alignment.

## [1.2.0] - 2026-04-04

### Changed
- Refined the app to a centered single-column experience with persistent navigation and wider medium+ breakpoints.
- Added side borders in the single-column layout to strengthen visual framing.
- Simplified assistant visuals by removing extra background treatments and streamlining avatar presentation.

### Added
- Added chat bubble positioning above the avatar for clearer assistant messaging.
- Added Playwright screenshot tooling support for local development workflows.

### Docs
- Added repository documentation standards for AGENTS workflow, changelog hygiene, and branch-history notes for Codex-driven changes.
- Added templates and folders for structured branch-level learning notes.
- Updated `README.md` with a Documentation & Change Management section.

## [1.1.0] - 2026-04-04

### Changed
- Redesigned EMSSpresso UI layout and assistant behavior to improve readability and message flow.
- Updated avatar art direction to a cup-in-space style and aligned the broader experience to a poster-like visual theme.

## [1.0.0] - 2026-04-03

### Added
- Delivered the first interactive EMSSpresso web app baseline (React client + Express server flow).

### Fixed
- Corrected JSONL phrase parsing where newline splits could break EspressoBot prompts.

## [0.1.0] - 2026-04-01

### Added
- Initialized the repository and project scaffold.
