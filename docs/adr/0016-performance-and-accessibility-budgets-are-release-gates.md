# ADR 0016: Performance and accessibility budgets are release gates

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

Mobile targets: LCP under 2.5 s, INP under 200 ms, CLS under 0.1, and a JS budget for the booking flow. WCAG 2.2 AA is checked with automated axe tests plus a manual keyboard and screen-reader pass.

## Rationale / consequences

Conversion and accessibility come first in the brief. Budgets enforced in CI keep them from slipping.
