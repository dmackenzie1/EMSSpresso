# Branch Note: work-science-blog-metadata

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** ## [Unreleased] → Changed

## Objective
Expand the Science/blog section with richer post content, lightweight decorative icon/text cues, and fake metadata (publish datetime, author, category) with reduced visual prominence.

## Scope
Included: `client/src/App.tsx`, `client/src/styles.css`, `CHANGELOG.md`, and this branch note.
Out of scope: backend/API behavior, pricing/live-stats logic, and routing structure.

## Work Log
- 09:43 UTC - Started work and reviewed current Science post rendering.
- 09:44 UTC - Planned data-model update for per-post metadata and additional entries.
- 14:58 UTC - Added structured metadata fields (icon/category/author/publishedAt) to Science posts and rendered subdued metadata row below each article.
- 14:59 UTC - Expanded several existing posts with extra paragraphs and added two new blog entries to increase content depth.
- 15:00 UTC - Ran `npm --prefix client run build` (pass).
- 15:00 UTC - Ran `npm --prefix server test` (failed: no `test` script defined).

## What Worked
- Adding metadata as fields on each post object kept rendering simple and made it easy to scale additional entries.
- A dedicated `.science-meta` utility class achieved the requested “smaller/less prominent” visual hierarchy with minimal style churn.

## What Did Not Work
- Attempted to run server tests, but `server/package.json` does not define a `test` script.

## Follow-ups
- Consider making post metadata filterable by category if Science entries continue to grow.

## Reviewer Notes
- Request focuses on visual hierarchy and content depth rather than behavior changes.
