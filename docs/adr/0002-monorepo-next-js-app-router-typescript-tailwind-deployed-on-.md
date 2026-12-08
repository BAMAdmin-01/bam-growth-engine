# ADR 0002: Monorepo: Next.js App Router + TypeScript + Tailwind, deployed on Vercel

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

One pnpm workspace with apps/web and shared packages (ui, booking-core, integrations, db). Marketing pages are static or ISR; booking and API routes run server-side.

## Rationale / consequences

Static pages give fast, crawlable SEO pages. Shared typed packages keep pricing and availability logic testable and reusable. Vercel previews give a staging URL for every branch.
