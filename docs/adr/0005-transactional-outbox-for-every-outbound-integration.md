# ADR 0005: Transactional outbox for every outbound integration

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

Booking state changes write integration_outbox rows in the same database transaction. Idempotent workers (Vercel Cron + Postgres queue) push them to Urable, GHL, Stripe (PaymentIntents already created in the request path are reconciled here only if a follow-up is needed) and the ad platforms, with retries and a dead-letter state.

## Rationale / consequences

No booking is lost when a vendor API is down, and no side effect runs twice. Each row carries a deterministic idempotency key and stores the external id it got back.
