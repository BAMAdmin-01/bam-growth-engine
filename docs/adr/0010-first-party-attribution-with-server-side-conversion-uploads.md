# ADR 0010: First-party attribution with server-side conversion uploads

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM Growth Engine Phase 0. See ../phase0-audit-architecture.md for the audit and architecture.

## Decision

Capture UTM parameters, gclid, gbraid, wbraid, fbclid, msclkid, referrer and landing page on the first visit into a first-party cookie and a sessions table. Store first touch on the customer and last non-direct touch on the booking. Send purchases server-side to GA4 (Measurement Protocol), Google Ads (click conversions plus enhanced conversions) and Meta CAPI, with event_id dedupe against the pixel.

## Rationale / consequences

Keeping booking on BAM's own domain fixes the attribution loss caused by today's off-domain Urable booking link. Server-side events survive ad blockers and let BAM report revenue rather than just form fills.
