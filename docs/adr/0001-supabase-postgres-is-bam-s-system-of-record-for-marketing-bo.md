# ADR 0001: Supabase Postgres is BAM's system of record for marketing, booking and attribution data

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

Leads, sessions, attribution touches, bookings, holds, prices, memberships, gift-card ledger and integration state live in a BAM-owned Supabase project. Urable stays the record for job execution, Stripe for card and wallet payments (ADR 0003), QuickBooks for the books, and GHL for messages. Square is not the website processor; its remaining role (possibly retired, or in-person only) is still to confirm.

## Rationale / consequences

BAM owns its data and can switch vendors. Every external system becomes a downstream copy linked through external_refs, so no single vendor holds the only copy of the customer journey.
