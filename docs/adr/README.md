# Architecture Decision Records

Phase 0. ADR 0003 is Decided (2026-12-07). The rest are Proposed and need Bailey's sign-off before implementation.

- [ADR 0001](./0001-supabase-postgres-is-bam-s-system-of-record-for-marketing-bo.md): Supabase Postgres is BAM's system of record for marketing, booking and attribution data
- [ADR 0002](./0002-monorepo-next-js-app-router-typescript-tailwind-deployed-on-.md): Monorepo: Next.js App Router + TypeScript + Tailwind, deployed on Vercel
- [ADR 0003](./0003-stripe-is-the-payment-processor-card-data-never-touches-bam.md): Stripe is the payment processor; card data never touches BAM servers (**Decided** 2026-12-07)
- [ADR 0004](./0004-one-revenue-path-into-quickbooks.md): Keep a single revenue story in QuickBooks (Urable invoices, matched Stripe payments)
- [ADR 0005](./0005-transactional-outbox-for-every-outbound-integration.md): Transactional outbox for every outbound integration
- [ADR 0006](./0006-webhook-inbox-with-a-unique-provider-event-id-constraint.md): Webhook inbox with a unique (provider, event_id) constraint
- [ADR 0007](./0007-double-booking-prevention-in-the-database.md): Double-booking prevention in the database
- [ADR 0008](./0008-urable-integration-through-its-public-api-v1-behind-a-featur.md): Urable integration through its public API v1, behind a feature flag
- [ADR 0009](./0009-gohighlevel-is-the-messaging-engine-not-the-database.md): GoHighLevel is the messaging engine, not the database
- [ADR 0010](./0010-first-party-attribution-with-server-side-conversion-uploads.md): First-party attribution with server-side conversion uploads
- [ADR 0011](./0011-catalog-and-pricing-are-owned-by-bam-and-mapped-to-urable-pr.md): Catalog and pricing are owned by BAM and mapped to Urable products
- [ADR 0012](./0012-money-in-integer-cents-time-in-utc.md): Money in integer cents, time in UTC
- [ADR 0013](./0013-secrets-and-pii-handling.md): Secrets and PII handling
- [ADR 0014](./0014-three-environments-local-staging-preview-production.md): Three environments: local, staging/preview, production
- [ADR 0015](./0015-seo-migration-keeps-url-parity.md): SEO migration keeps URL parity
- [ADR 0016](./0016-performance-and-accessibility-budgets-are-release-gates.md): Performance and accessibility budgets are release gates
- [ADR 0017](./0017-bam-owned-gift-card-ledger.md): BAM-owned gift card ledger in Supabase
- [ADR 0018](./0018-foundation-implementation-choices.md): Foundation implementation choices for the first staging build
