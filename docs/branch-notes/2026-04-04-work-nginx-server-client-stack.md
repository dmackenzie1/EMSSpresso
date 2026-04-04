# Branch Note: work-nginx-server-client-stack

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` -> `### Changed`

## Objective
Update deployment topology so Docker always runs three components together: an Nginx reverse proxy, a server container for API/key-backed workflows, and a client container for the web app.

## Scope
In scope: Docker compose topology, Nginx proxy routing, server containerization, and README/changelog/branch-note documentation updates.
Out of scope: frontend feature/UI rewrites and server API behavior changes.

## Work Log
- 17:05 UTC - Completed mandatory pre-work review of `AGENTS.md`, all `reference/*` files, `README.md`, `CHANGELOG.md` (`[Unreleased]` + latest release), and recent relevant branch notes.
- 17:12 UTC - Added `apps/server/Dockerfile` so the API runs as a first-class container in deployment.
- 17:14 UTC - Replaced single-service compose topology with `proxy` + `client` + `server`.
- 17:16 UTC - Added `nginx/proxy.conf` to route `/api/*` to server and all other routes to client over one TLS ingress.
- 17:20 UTC - Updated `README.md` and `CHANGELOG.md`; attempted `docker compose config` (blocked: docker CLI unavailable) and ran server syntax checks (`node --check`).

## What Worked
- Splitting proxy from client kept routing responsibilities explicit and makes backend expansion straightforward.
- Reusing the existing client image build while adding a dedicated server Dockerfile minimized churn.

## What Did Not Work
- Initial previous single-container nginx setup could not satisfy the requirement to keep an always-on programmatic server container in the deployment stack.
- `docker compose config` verification could not run in this environment because Docker is not installed.

## Follow-ups
- Validate whether production environments should terminate TLS at the proxy only (current plan) or additionally use mTLS between containers.

## Reviewer Notes
- This branch intentionally reintroduces an active server container in deployment per stakeholder requirements.
