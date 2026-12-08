# ADR 0007: Double-booking prevention in the database

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

Holds and bookings reserve a tstzrange per crew. A Postgres EXCLUDE USING gist (crew_id WITH =, time_range WITH &&) constraint applies while status is held or confirmed. Holds expire after 10 minutes.

## Rationale / consequences

The database itself rejects overlapping slots, even when two customers check out at the same moment. Application checks alone can race.

## Amendment (2026-12-08)

The exclusion constraint also covers `pending_payment` and `scheduled`, matching the Phase 0 data model in `docs/phase0-audit-architecture.md`. Those statuses occupy a crew the same way `held` and `confirmed` do. `completed`, `canceled`, `no_show`, and `expired` do not block new reservations. A hold, and an unpaid booking, move to `expired` after 10 minutes so the row drops out of the constraint and the window can be offered again. Confirmed work stays blocked until the status changes. See ADR 0018.
