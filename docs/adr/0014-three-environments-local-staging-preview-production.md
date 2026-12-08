# ADR 0014: Three environments: local, staging/preview, production

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

Local uses the Supabase CLI and Stripe test-mode keys. Staging is a separate Supabase project, Stripe test mode, and Urable writes off. Every pull request gets a Vercel preview. Production deploys from main only after staging QA, and database migrations go through CI. Live Stripe keys never leave the production environment.

## Rationale / consequences

This follows the brief's rule to test in staging before production and to leave live systems untouched during development.
