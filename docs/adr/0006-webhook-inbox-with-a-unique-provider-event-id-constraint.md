# ADR 0006: Webhook inbox with a unique (provider, event_id) constraint

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

Every inbound webhook (Stripe, GHL, QuickBooks, and Square only if it remains in use) is checked for a valid signature against the raw body (Stripe-Signature and the endpoint secret for Stripe), inserted into webhook_inbox with ON CONFLICT DO NOTHING on (provider, event_id), acknowledged quickly, and processed asynchronously. Stripe event ids are used as event_id.

## Rationale / consequences

Providers retry deliveries. The unique key makes a repeated event a no-op, which prevents duplicate payments and revenue records.
