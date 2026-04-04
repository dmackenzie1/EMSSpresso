# Branch Note: work-client-nginx-http-only

- **Date:** 2026-04-04
- **Owner:** Codex + reviewer
- **Related PR:** TBD
- **Related Changelog Entry:** `## [Unreleased]` -> `### Fixed`

## Objective
Fix Docker Compose startup failure where the client container exits because it tries to load TLS cert files that only exist for the external proxy ingress.

## Scope
In scope: client container Nginx runtime config, Docker image wiring, and required paper-trail docs updates.
Out of scope: frontend feature changes and server API behavior changes.

## Work Log
- 18:28 UTC - Completed mandatory pre-work review of `AGENTS.md`, all `reference/*` files, `README.md`, `CHANGELOG.md` (`[Unreleased]` + latest release), and relevant recent branch notes (`work-nginx-server-client-stack`, `work`).
- 18:29 UTC - Identified failure cause: client image reuses TLS-enabled `nginx/default.conf`, but client service has no mounted certs and should only serve internal HTTP to proxy.
- 18:30 UTC - Added an internal HTTP-only Nginx config for the client image and updated Dockerfile to use it.
- 18:31 UTC - Attempted `docker compose -f docker-compose.yml config` and `docker compose -f docker-compose.yml build client`; blocked because Docker CLI is not available in this execution environment.
- 18:33 UTC - Ran `npm ci`, `npm run build`, and `npm run lint` as non-Docker verification checks.

## What Worked
- Splitting proxy TLS config from client internal config removed unnecessary certificate coupling for the client container.

## What Did Not Work
- Reusing the same TLS-enabled Nginx config in both proxy and client containers caused startup failure when certs were absent in the client runtime.
- Docker-level validation commands could not run here because the environment does not have a `docker` binary installed.

## Follow-ups
- Optionally add a startup preflight script that validates `.ssl/localhost.pem` and `.ssl/localhost-key.pem` before bringing up the proxy service.

## Reviewer Notes
- This keeps TLS termination strictly at the `proxy` service while the client service remains an internal HTTP upstream.
