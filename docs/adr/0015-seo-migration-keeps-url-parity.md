# ADR 0015: SEO migration keeps URL parity

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

All 9 URLs in the current sitemap keep their exact paths (www host, no trailing slash). New pages are added beside them. book.bamdetailingllc.com becomes a 301 to /book. A full redirect map is kept in code and tested in CI.

## Rationale / consequences

Keeping existing paths is the safest way to keep rankings. The book subdomain is printed in social posts and ads, so it must keep working.
