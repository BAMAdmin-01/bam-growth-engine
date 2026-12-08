# ADR 0011: Catalog and pricing are owned by BAM and mapped to Urable products

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

Services, vehicle size classes, the price matrix, add-ons and durations live in Supabase and are edited in a small admin. Each item maps to a Urable productServiceId. A nightly job reports any drift.

## Rationale / consequences

Instant upfront pricing needs fast local reads. Mapping to Urable keeps invoices consistent for technicians.
