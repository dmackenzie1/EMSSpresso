# Branch Note: work-port-80-no-notifications

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` → `### Changed`

## Objective
Make EMSSpresso directly accessible on HTTP port 80 (not HTTPS-only redirect) and disable browser notification permission prompts.

## Scope
In scope: proxy Nginx behavior, headers controlling browser notification permissions, and required documentation updates (`CHANGELOG.md`, this branch note).
Out of scope: UI feature redesigns, simulator/business logic changes, and HTTPS certificate generation workflow.

## Work Log
- 20:05 UTC - Started task.
- 20:08 UTC - Completed mandatory pre-work review: `AGENTS.md`, all files under `reference/`, `README.md`, `CHANGELOG.md` (`[Unreleased]` + latest release), and relevant branch notes (`2026-04-04-work-nginx-server-client-stack.md`, `2026-04-04-work-token-placeholders.md`).
- 20:11 UTC - Updated `nginx/proxy.conf` so port 80 proxies directly to client/server (no HTTPS redirect) and added `Permissions-Policy: notifications=()` headers on both 80/443 server blocks.
- 20:12 UTC - Ran `nginx -t -c /workspace/EMSSpresso/nginx/proxy.conf`; command could not run because `nginx` binary is not installed in this environment.

## What Worked
- Replacing the port-80 redirect with the same proxy routing used on 443 made `http://localhost` a first-class entry point without changing container topology.
- Sending `Permissions-Policy: notifications=()` at the proxy layer cleanly blocks browser notification permission prompts for both HTTP and HTTPS ingress.

## What Did Not Work
- Local Nginx syntax validation (`nginx -t`) was not possible because the host environment does not have the `nginx` CLI installed.

## Follow-ups
- Validate behavior in a real browser session with Docker (`http://localhost`) once container runtime is available.

## Reviewer Notes
- This change is expected to alter ingress behavior only; app routes/content should remain unchanged.
