# ADR 0013: Secrets and PII handling

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

Secrets live only in Vercel environment variables, scoped per environment. The Supabase service role and Stripe secret / restricted keys and webhook secrets are used only server-side. The Stripe publishable key is the only payment credential allowed in the browser. RLS is on for every table, with deny-all to anon on PII tables. Logs redact PII. No customer data reaches the client beyond the current session's own booking. No card numbers are stored.

## Rationale / consequences

Meets the brief's rule never to expose customer data or credentials and limits the damage of any one leak.
