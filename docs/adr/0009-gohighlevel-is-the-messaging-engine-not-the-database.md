# ADR 0009: GoHighLevel is the messaging engine, not the database

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

The site upserts contacts, tags and opportunities in GHL with a Private Integration Token (API v2) that has only the scopes it needs. GHL workflows send confirmations, reminders, review requests and win-backs.

## Rationale / consequences

This reuses BAM's existing CRM and its A2P SMS setup while Supabase stays the record. Least-privilege tokens limit the damage if a token leaks.
