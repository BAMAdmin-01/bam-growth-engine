# ADR 0008: Urable integration through its public API v1, behind a feature flag

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

Create Urable customers, items (vehicles) and field jobs through app.urable.com/api using a scoped API key. URABLE_WRITE_ENABLED=false outside production. Before creating a job, look up the stored urable_job_id. Poll jobs every 5–15 minutes for completion, because the public spec lists no webhooks.

## Rationale / consequences

Urable publishes an OpenAPI spec with job creation, but it has no idempotency keys or webhooks. BAM-side dedupe plus polling closes both gaps safely.
