# EMSS Application Descriptions (Working Reference)

Date captured: 2026-04-04.
Purpose: preserve canonical-ish product descriptions provided by stakeholders so future UI copy, jokes, docs, and bug triage stay anchored to real system behavior.

## Talky-Bot
- Real-time audio transcription web app + API for flight loops (including ISS Space-to-Ground).
- Supports live transcript viewing and historical playback.
- Uses an Express backend + frontend UI with persistent storage for utterances/channel metadata.
- Integrates with WhisperX transcription services.

## CODA (Contextual Operations Data Activation)
- Timeline and data aggregation platform for mission/training/testing telemetry.
- Aligns contextual data with synchronized clocks so operators can relive/analyze moments precisely.
- Full-stack TypeScript app (React/Vite/Express/PostgreSQL) with WebSocket-based real-time behavior.
- Includes clock/time utilities and external integrations.

## Maestro
- Web-based IVA/EVA procedure authoring platform replacing manual document workflows.
- Structured collaborative editing models for steps/sync blocks and related procedure artifacts.
- Exports to formatted Word docs and timeline-style execution outputs.
- Integrates with simulation/command tooling for richer procedure validation.

## AEGIS (Artemis EVA GIS)
- Web-based GIS + execution tool for Artemis lunar surface EVA planning/training/execution.
- Uses high-resolution map/elevation assets in the EVA product development loop.
- Built for heavy geospatial assets and synchronized multi-user planning workflows.

## EMSS Logs
- Centralized logging + alerting stack across EMSS applications.
- Uses Logstash ingestion and OpenSearch storage/search with custom full-stack utilities.
- Supports alert rule management and log suppression workflows.

## Content tone notes for EMSSpresso
- Prefer references to real product behaviors (transcription, timeline alignment, procedure authoring, GIS planning, logging/alerting).
- Keep humor short and mission-safe: playful, not confusing.
- Useful recurring joke anchors: hydration reminders, queue latency, handoff rituals, snack diplomacy.
