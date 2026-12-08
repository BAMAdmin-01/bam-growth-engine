# ADR 0012: Money in integer cents, time in UTC

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

All amounts are stored as integer cents (matching Square and Urable). Timestamps are stored as timestamptz in UTC and shown in America/New_York.

## Rationale / consequences

This avoids rounding errors and daylight-saving bugs in scheduling.
