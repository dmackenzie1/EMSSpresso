# Changelog

All notable changes to this project should be documented in this file.

The format is based on Keep a Changelog and follows simple semver-style sections.

## [Unreleased]

### Added
- Added a persistent footer call-to-action on all pages (`'add EMSSPressobot' to your own page.`) that links to a new `/add-emsspressobot` setup page with copy/paste console loader and script-tag embed snippets. Intent: give users an in-product path to quickly install or demo the portable EMSSpressoBot on external pages.
- Added a new `Wrappers` route/page that presents EMSS/TalkyBot/CODA/GitLab/Wiki links as “EMSSpresso-mode” cards and loads the selected target in an embedded iframe panel with direct open-in-new-tab fallback actions. Intent: validate a cleaner, funnier in-product wrapper experience for real EMSS destinations without leaving the site shell.
- Added `utils/emsspressobot.js` as a one-line console-paste utility that spawns an animated EMSSpressoBot overlay with built-in SVG art, rotating dialogue, and synthesized sound cues on arbitrary websites. Intent: enable portable “bring your own bot” demos without requiring site integration or external assets.

### Fixed
- Restored pricing/data page reliability in deployed HTTPS environments by changing the client API fallback from hardcoded `http://localhost:4000/api` to same-origin `/api` (with local Vite dev fallback still on port 4000), and added an explicit Pricing error card so failures no longer appear as a missing page. Intent: ensure `/pricing` is visibly present and functional instead of silently rendering empty when API base URL resolution fails.

### Docs
- Added branch note `2026-04-04-work-espresso-bot-more-sayings.md` documenting mandatory pre-work review completion plus the expanded sayings request for both website and embeddable script surfaces. Intent: preserve why this copy-focused bot refresh was made and what areas were intentionally included.
- Added branch note `2026-04-04-work-footer-hosted-bot-loader.md` documenting mandatory pre-work review, hosted loader decisions, and validation notes for this follow-up request. Intent: preserve why footer/install copy now points at the deployed EMSSpresso domain.
- Added branch note `2026-04-04-work-footer-add-emsspressobot.md` documenting mandatory pre-work review completion, footer CTA + setup-page decisions, and verification notes. Intent: preserve implementation rationale for this EMSSpressoBot onboarding path.
- Added branch note `2026-04-04-work-pricing-page-restore.md` documenting mandatory pre-work review completion, API fallback decisions, verification commands, and screenshot-tooling limitation. Intent: preserve rationale and maintenance context for this pricing-page recovery fix.

### Changed
- Expanded the EMSSpressoBot dialogue pools by adding ~100 new humorous mission-safe sayings to both the website prompt source (`apps/client/public/espresso-lines.jsonl`) and the embeddable loader script line set (`apps/client/public/emsspressobot.js` + `utils/emsspressobot.js`). Intent: give users much higher phrase variety during both in-app browsing and external page demos.
- Updated the global footer CTA copy to remove quotes and correct naming (`Add EMSSpresso-Bot to your own page.`), and switched installation snippets to load from `http://emsspresso.emss-mess.org/emsspressobot.js` instead of repository placeholder paths. Intent: make bot installation wording clearer and provide a ready-to-use hosted import URL for external pages.
- Published the portable loader script to `apps/client/public/emsspressobot.js` so production builds serve it directly from the EMSSpresso site domain. Intent: keep the install flow stable and independent from raw-repo URLs.

- Improved `utils/emsspressobot.js` follow-up behavior by expanding dialogue variety, removing occasional mirrored/backward rendering, and changing movement to proximity-triggered dodge-and-return motion that better matches the in-app mascot feel. Intent: address user feedback so the portable console bot feels more authentic and visually consistent during demos.
- Restyled the Live Stats page into a transcript-like stream with dark segmented rows, speaker badges, timestamp/play metadata, and compact secondary context lines while preserving the existing auto-generated feed cadence. Intent: match stakeholder-requested mission loop transcript aesthetics so live updates are easier to scan at a glance.
- Removed the `▶` play indicator from each Live Stats transcript metadata row while keeping speaker/time and sub-metadata details unchanged. Intent: simplify the live feed row chrome and remove transport-style visual noise.
- Updated `nginx/proxy.conf` so `http://localhost` (port 80) directly serves the EMSSpresso app/API instead of redirecting to HTTPS, and added a `Permissions-Policy: notifications=()` response header on both HTTP and HTTPS ingress blocks. Intent: satisfy direct port-80 access while preventing browser notification permission prompts.
- Temporarily removed the `Wrappers` entry from top navigation and disabled the `/wrappers` route so users no longer see or enter the currently non-functional wrapper flow. Intent: prevent broken wrapper UX from appearing in the live product until integrations are reliable.
- Updated Wrappers launch behavior so each button opens a new EMSSpresso-hosted `/wrappers?site=<slug>` tab that keeps the avatar/shell visible while rendering the destination in a large iframe, with popup-block fallback to inline same-page iframe rendering. Intent: satisfy the new-page wrapper request while preserving a near-full-width embedded view when new tabs are blocked.
- Simplified the `Wrappers` page into a minimal launchpad that removes iframe embedding, descriptive text, and source-link cards, replacing them with direct one-click buttons (e.g., CODA, TalkyBot, EMSS Logs) that open destinations in a new browser window/tab. Intent: match stakeholder preference for a faster, cleaner jump-off experience.
- Refactored `apps/client/src/App.tsx` from an 800+ line monolith into route-focused page components plus shared layout/coach/card modules, with utilities/constants extracted into dedicated files (`pages/*`, `components/*`, `hooks/useBlip.ts`, `constants/*`, `data/sciencePosts.ts`). Intent: make client code easier to navigate and maintain without changing visible product behavior.

### Changed
- Reworked deployment topology to a mandatory three-container stack (`proxy`, `client`, `server`) where Nginx terminates TLS and reverse-proxies `/api/*` to the server container and all other routes to the client container. Intent: guarantee a persistent server-side execution surface for key-backed automations (e.g., LLM/blog workflows) while keeping client and server behind a single ingress.
- Removed the Home-page “Core productivity modules” section (including all ten module cards) to keep the landing experience focused on marquee telemetry + primary overview content without secondary module clutter. Intent: apply stakeholder direction to fully retire the module wall and reduce homepage visual noise.
- Replaced the Home-page “Mini Live Stats” rotator with a high-contrast yellow single-line marquee ticker that continuously scrolls admission text, expanded “Core productivity modules” to 10 angled cards (removing “Catalog-Backed Humor Engine” and adding five humor-aligned modules), and simplified the Live Stats page header to a passive “Live Admission Feed” card while retaining 20-row preload + ongoing stream behavior. Intent: match stakeholder direction for a standout never-ending ticker, denser playful module wall, and cleaner feed-first live-stats presentation.
- Consolidated the six product feature modules directly into a tighter Home-page grid, removed Features from top-level navigation, and added a rotating “Mini Live Stats” banner on Home that reuses existing live-stat message text while preserving the full Live Stats page. Intent: reduce page-hopping and put key productivity/context signals in the first-view homepage experience.
- Simplified the Live Stats page into an "Admission Stats Feed" by removing offset/records-flow helper text and the manual "Load 1 now" control, while keeping the 20-row initial load plus continuous 5–10 second streaming updates and auto-scroll behavior. Intent: present the feed as a cleaner always-live experience without operator-facing debug controls.
- Tuned live-stat sentiment generation so coffee-positive events (e.g., latte refills) emit positive deltas and coffee-shortage events ("needs coffee", "out of coffee") emit negative deltas. Intent: make feed trends match the message semantics and stakeholder expectations.
- Standardized the repository into an NPM Workspace monorepo (`apps/client`, `apps/server`) and migrated the live stats generator and mock data directly into the React client, making the frontend a true Single Page Application (SPA) that no longer requires an API backend to function. Intent: align with the EMSS Standard Stack structure (like `talky-bot`) while making the project 100% open-source safe by removing proprietary backend dependencies.
- Updated the Docker topology to strictly use an `nginx:alpine` reverse proxy that serves the production-compiled static React assets over HTTPS. Intent: perfectly simulate the FIT deployment environment without requiring the legacy Node.js Express server in production.
- Added `scripts/make-dev-ssl-cert.sh` using `mkcert` and `openssl` to generate local trusted certificates, and configured the Vite dev server to use them. Intent: provide an OSS-friendly equivalent to EMSS internal tools for local HTTPS development.
- Completely redesigned live stats generation to produce large-scale human-style updates (combinatorial fake names in the thousands, JSC/EMSS division zones including XI/XA references, and action templates for coffee boosts, code check-ins, donation callouts, and follower deployment) plus frontend pacing changes that show 20 initial rows then stream one new row every 5–10 seconds. Intent: make telemetry feel relatable and continuously readable instead of generic game-stat spam.
- Reworked the Home, Features, Pricing, Science, and assistant speech layout: homepage highlights now use a staggered left/center/right “poster wall” flow, features were rewritten with non-repetitive detailed module copy, pricing cards gained lightweight icon accents, science gained six additional EMSS-themed posts, and coach speech now floats above the avatar without shifting mascot position. Intent: make the experience less dry/rigid while preserving scanability and the mission-safe humor tone requested by stakeholders.
- Restored and pinned the 10 explicitly requested legacy assistant lines (including the original “Hello, welcome to EMSS Espresso.” variant) at the top of `client/public/espresso-lines.jsonl` while retaining newer catalog-driven lines below. Intent: satisfy strict stakeholder wording retention without rolling back expanded EMSS prompt coverage.
- Parsed and integrated a new 100-line EMSS humor dataset into live surfaces (assistant prompts, feature cards, fake alerts/events, and testimonials) with explicit project-based categorization. Intent: turn stakeholder-provided joke/fact inventory into reusable in-product content instead of one-off copy.
- Overhauled app copy across assistant prompts, homepage highlights, feature cards, science/blog posts, and API-fed dashboard/pricing/testimonial text to be heavily EMSS-specific (Talky-Bot, CODA, Maestro, AEGIS, EMSS Logs) with mission-safe coffee/productivity humor. Intent: align tone with stakeholder direction for ~75% EMSS-referential content and improve domain authenticity across the full experience.
- Expanded `client/public/espresso-lines.jsonl` with product-themed assistant prompts referencing TalkingBot, CODA, Maestro, and Aegis plus extra mission-humor tidbits. Intent: make rotating bot dialogue feel more specific to EMSS applications and more entertaining during repeated use.
- Refined the new assistant prompt set to align with real EMSS product descriptions (Talky-Bot transcription, CODA timeline sync, Maestro procedure/export workflows, AEGIS lunar GIS planning, and EMSS Logs alerting). Intent: improve domain accuracy and product coverage while preserving playful one-line humor.
- Expanded the Science journal with two additional posts, added richer long-form paragraphs, and introduced low-prominence post metadata (icon, category, fake author, and publish datetime) beneath each entry. Intent: make the blog area feel more realistic, information-dense, and easier to skim without overpowering main content.
- Doubled the moving assistant avatar size and expanded its viewport bounds calculations to match the larger footprint. Intent: make the evasive mascot visibly more prominent without clipping off-screen.
- Refined the overactive coach presentation by making the moving avatar transparent and size-identical to the header mascot, slowing dodge movement cadence/transition speed, and giving speech bubbles a rounder cartoony style with darker text. Intent: remove motion artifacts and improve readability while preserving playful assistant behavior.
- Restored the original generated assistant prompt set in `client/public/espresso-lines.jsonl` and performed a second-pass homepage infographic text-box refresh (mission success, predictive brewing, integration/security, safety advisories) with stronger visual chip styling. Intent: address reviewer follow-up for generated-line parity while improving flyer-like readability and wording alignment to the reference image direction.
- Aligned the app’s Espresso Bot avatar and core mission copy to the new `reference/Initial_Image.png` and `reference/Initial_Chat.txt` ground-truth artifacts, including refreshed homepage/features language and assistant prompt lines (predictive brewing, inductive coffee scaling, safety advisories, integration/security framing). Intent: keep the live product visuals and messaging consistent with stakeholder-approved reference materials.
- Updated app copy/visual polish to reflect EMSS wordplay ("Welcome to EMSSpresso"), added header-to-main spacing, restored the "More Caffeine = More Productivity" line to a yellow top-aligned treatment, and refined pricing CTAs to "buy us a latte/cappachino/espresso/mocha." Intent: align brand language and hierarchy with stakeholder feedback.
- Added a subtle UI blip sound when assistant/live-stats text appears and deepened the avatar plate/shadow treatment for clearer mascot contrast. Intent: improve perceived responsiveness and visual depth without changing layout structure.
- Refined the espresso mascot SVG by moving the cup lower/right into the saucer center, rounding the cup rim/coffee opening and handle contours, enlarging blush circles, and increasing plate contrast layering. Intent: better match the approved reference pose so the cup reads as seated in the plate instead of perched on its back edge.

### Fixed
- Split client-container Nginx runtime config to HTTP-only (`nginx/client.conf`) and updated the client Docker image to use it instead of the TLS cert-dependent config, preventing `docker compose up` startup failures from missing `/etc/nginx/ssl/localhost.pem` in the client service. Intent: keep TLS termination at the proxy while allowing the internal client upstream to boot reliably.
- Switched the Live Stats page to client-side EMSSpresso stat generation so it immediately auto-fills 20 rows on page load and keeps appending one new row every randomized 5–10 seconds without requiring external feed/API availability. Intent: guarantee the live feed always behaves as an EMSSpresso-generated stream rather than an admissions-backed dependency.
- Normalized live stat timestamps to `YYYY-MM-DDTHH:MM:SS` by trimming milliseconds/timezone output at the API source and formatting table rendering accordingly. Intent: keep telemetry timestamps concise and consistent for scanning.

### Docs
- Updated `README.md` with a “Run EMSSpressoBot on Any Page” section that includes a raw-GitHub console loader snippet and bookmarklet helper template for portable bot injection by URL. Intent: give users a direct copy/paste path to launch EMSSpressoBot on arbitrary pages from a shared link.
- Added branch note `2026-04-04-work-emsspressobot-console-followup.md` documenting the sayings/movement/orientation follow-up, mandatory pre-work review completion, and validation checks. Intent: preserve rationale and experiment history for the console bot refinement pass.
- Added branch note `2026-04-04-work-emsspressobot-console-script.md` documenting mandatory pre-work review completion, implementation details, and verification checks for the console bot utility. Intent: preserve rationale and maintenance history for this portable script addition.
- Added branch note `2026-04-04-work-live-stats-transcript-style.md` documenting mandatory pre-work review completion plus transcript-style live-feed UI decisions, build verification, and screenshot-tooling limitations. Intent: preserve rationale and implementation history for this live-stats styling pass.
- Added branch note `2026-04-04-work-live-stats-remove-play-button.md` documenting mandatory pre-work review completion plus the transcript metadata glyph-removal rationale. Intent: preserve maintenance context for this focused live-feed cleanup.
- Added branch note `2026-04-04-work-live-stats-emsspresso-autofill.md` documenting mandatory pre-work review completion, implementation decisions, and verification notes for the Live EMSSpresso feed auto-population fix. Intent: preserve rationale and maintenance history for this feed reliability update.
- Added branch note `2026-04-04-work-hide-wrappers-nav.md` documenting mandatory pre-work review completion and temporary wrappers visibility rollback rationale. Intent: preserve why wrapper navigation was hidden while integrations are unavailable.
- Added branch note `2026-04-04-work-wrappers-iframe-new-page.md` documenting mandatory pre-work review completion, new-tab wrapper strategy, popup fallback behavior, and follow-up iframe-policy handling ideas. Intent: preserve decision history for this wrapper UX iteration.
- Added branch note `2026-04-04-work-wrappers-new-window-buttons.md` documenting mandatory pre-work review completion plus the no-iframe/no-copy launcher simplification decision. Intent: preserve rationale and follow-up context for this wrapper UX trim pass.
- Added branch note `2026-04-04-work-app-tsx-refactor.md` documenting mandatory pre-work review completion plus App monolith decomposition decisions, build validation, and follow-up guidance. Intent: preserve rationale and maintenance context for the client-side refactor.
- Added local-only token placeholders (`GITLAB_PERSONAL_ACCESS_TOKEN`, `CLAUDE_PERSONAL_ACCESS_TOKEN`) to `.env.example` and documented using `.env.local` for personal values so contributors can configure integrations without risking secret commits. Intent: make local token setup explicit while reinforcing repo-safe secret hygiene.
- Added branch note `2026-04-04-work-emss-wrapper-links.md` documenting mandatory pre-work review completion, wrapper-hub decisions, environment tooling constraints, and follow-up iframe-policy checks. Intent: preserve rationale/history for this first pass at cross-site wrapper embedding.
- Added branch note `2026-04-04-work-nginx-server-client-stack.md` documenting mandatory pre-work review and the proxy+server+client topology decision. Intent: preserve why the deployment model now requires all three services in every environment.
- Added branch note `2026-04-04-work-home-remove-core-productivity-modules.md` documenting mandatory pre-work review plus the homepage module-wall removal/test outcomes. Intent: preserve rationale and verification context for this stakeholder-directed cleanup pass.
- Added branch note `2026-04-04-work-home-live-banner-marquee.md` documenting mandatory pre-work review completion plus this marquee/module/live-feed iteration decisions. Intent: preserve rationale and implementation history for this follow-up homepage + live-stats pass.
- Added branch note `2026-04-04-work-home-feature-consolidation-banner.md` documenting required pre-work review, homepage feature consolidation, mini live-stats banner behavior, and screenshot limitation. Intent: preserve rationale and verification notes for this homepage information-architecture update.
- Added branch note `2026-04-04-work-live-stats-feed-simplify.md` documenting mandatory pre-work review completion and this follow-up live-feed simplification/sentiment pass. Intent: preserve reviewer-driven rationale and implementation context for future live-stats tweaks.
- Added branch note `2026-04-04-work-live-stats-generator-refresh.md` documenting mandatory pre-work review completion, generator redesign decisions, polling cadence changes, and screenshot tooling limitation. Intent: preserve rationale and verification notes for this live-stats overhaul.
- Strengthened `AGENTS.md` with a mandatory pre-work documentation review policy that explicitly requires reading `reference/`, README, changelog context, and relevant branch-note history before implementation. Intent: enforce consistent historical/reference grounding for every new Codex task.
- Added `docs/CODEX_PREWORK_CHECKLIST.md` as a repeatable pre-implementation checklist covering required reading, branch-note kickoff, and commit/PR hygiene. Intent: provide an easy, explicit ritual so future branches do not skip repository/reference review.
- Added branch note `2026-04-04-work-homepage-features-science-refresh.md` documenting reference scan coverage, layout/content redesign decisions, build/screenshot checks, and follow-up options. Intent: preserve rationale for this broad UX/content iteration.
- Added branch note `2026-04-04-work-legacy-prompt-preservation.md` documenting the exact-line restoration request and compatibility rationale. Intent: preserve why legacy wording is intentionally retained alongside newer copy.
- Added `reference/EMSS_Jokes_Catalog_2026-04-04.md` with per-project categorized lines (Talky-Bot, AEGIS, Maestro, EMSS Logs, CODA) and suggested reuse mappings. Intent: preserve a structured humor/fact backlog for future feature, copy, and bug-context updates.
- Added `reference/EMSS_Application_Descriptions.md` as a preserved source-of-truth style content reference for future EMSSpresso features, copy tuning, and bug-context work. Intent: keep future changes anchored to real EMSS application behaviors and naming.
- Added branch note `2026-04-04-work-emss-content-overhaul.md` documenting the broad EMSS-themed content rewrite scope, rationale, and follow-ups. Intent: preserve why this copy-heavy pass touched multiple surfaces at once.
- Added branch note `2026-04-04-work-reference-second-pass.md` to capture the generated-line restoration request and follow-up text-box styling decisions. Intent: preserve review-driven rationale for this refinement pass.
- Added branch note `2026-04-04-work-reference-ground-truth.md` documenting reference-artifact alignment decisions, constraints, and follow-ups. Intent: preserve why and how this copy/art pass was executed.
- Added branch note `2026-04-04-work-brand-audio-spacing.md` to capture implementation decisions, tests, and follow-ups for this brand/audio/spacing pass. Intent: preserve maintenance context for future UI copy and interaction tweaks.

### Chore
- Ran a post-refactor repository verification pass by reinstalling workspace dependencies and executing root `build`/`test`/`lint` plus server syntax checks (`node --check` on `apps/server/src/index.js` and `apps/server/src/data.js`). Intent: quickly confirm the large workspace refactor still has a healthy baseline before new feature work continues.
- Added branch note `2026-04-04-work-doc-review-enforcement.md` to capture process-hardening rationale, implementation steps, and follow-up CI enforcement ideas. Intent: preserve why this governance update was introduced after review feedback.
- Upgraded core client/runtime dependencies to current major releases (React 19.2.4, React Router 7.14.0, Vite 8.0.3, TypeScript 6.0.2, Express 5.2.1) and regenerated client/server `package-lock.json` files; Tailwind was intentionally held at 3.4.19 after a failed v4 compatibility build. Intent: keep the app on broadly adopted current versions while preserving stable CSS build behavior.
- Refreshed client/server dependency ranges and regenerated both `package-lock.json` files (React Router 6.30.3, Vite 6.4.1 toolchain, Express 4.22.1/CORS 2.8.6, and related type/build packages). Intent: keep lockfiles current on supported major versions while reducing drift across local environments.

### Changed
- Reworked site navigation and content architecture by removing Dashboard/Settings/FAQ/Testimonials routes, adding a long-form Science journal view, and rebuilding Home/Features/Pricing with cleaner card layouts and richer copy. Intent: turn placeholder pages into a coherent product-facing experience.
- Adjusted header and mascot behavior so the tagline sits lower with the title block, “Welcome to EMS Espresso” appears bottom-right, and the assistant now returns to a resting corner after a short 8-second dodge burst. Intent: improve visual hierarchy while reducing distracting movement.
- Expanded live stat rendering with timestamps and more variable game-like status messaging inputs from the API. Intent: make the feed feel dynamic over hundreds of entries instead of repetitive.

### Docs
- Added branch note `2026-04-04-work-cleanup-content-refresh.md` to document objective, decisions, failures, and follow-ups for this cleanup branch. Intent: preserve branch-level rationale and experiment history for maintainers.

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
