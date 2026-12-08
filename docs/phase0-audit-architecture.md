# BAM Growth Engine: Phase 0 Competitive Audit, Architecture, Roadmap and Sitemap

Prepared 2026-12-07 for Bailey Morgerson, BAM Mobile Detailing LLC (Lexington, KY). Updated 2026-12-07 (America/New_York) after Bailey confirmed that Stripe and Urable, not Square, are connected to QuickBooks today, and decided the new website will take deposits and payments through Stripe. This is research and planning only: no production system (website, Urable, GoHighLevel, QuickBooks, Stripe, or Square) was changed or called. Research covered public pages only, fetched with curl on 2026-12-07. Raw captures are in `../research/`.

## 1. Executive summary

- **mastermobilecleaning.com is not a detailing company.** It is MasterMobile, a SaaS booking-and-marketing product for detailers ($1,500/mo early access). Its feature list is a close blueprint for the BAM Growth Engine: a page for every service in every city, an 8-step phone-first checkout with step-level drop-off analytics, revenue by source including partners, deposits and fraud checks, review requests, and Urable/QuickBooks sync.
- **Mint (Atlanta) and Advanced Mobile Detailing (Louisville) run the same playbook.** Both use Essentials/Deluxe packages, upfront prices by vehicle size, a 25% deposit, 20–35 location pages, LocalBusiness + FAQ + OfferCatalog schema, gift-card bonuses and on-domain booking. They share package names and nearly identical copy, which suggests a common vendor or template (this is inference).
- **AMD already runs a close cousin of the architecture BAM is planning:** a custom Next.js booking app on Vercel with Square Web Payments (card, Apple Pay, Square gift cards), slot holds, coupons, server-side GA and Meta events, and prices synced from Urable, with Urable writes behind a flag. BAM's website payments will use Stripe instead of Square, which is also what Mint's checkout uses.
- **BAM's current site** (bamdetailingllc.com, Duda, built by Detailers Roadmap) has 9 indexed URLs. It has no city pages, no blog and no on-domain booking: "Book" goes to an Urable virtual shop, which breaks attribution. No GA4/GTM tag was found in the source.
- **Urable has a public REST API** (OpenAPI spec at app.urable.com/docs) with scoped keys and job creation, but its spec lists no webhooks and no idempotency keys. BAM must dedupe on its own side and poll for job completion.
- **The biggest integration risk is still duplicate revenue, now with a clearer picture.** On 2026-12-07 Bailey confirmed that Stripe and Urable are what currently connect to QuickBooks, not Square. The website will also charge in Stripe (ADR 0003, decided). If the Stripe-QBO connector books those charges as sales and Urable also posts an invoice for the same job, revenue is counted twice. Recommended default (ADR 0004, still proposed): Urable posts the invoice; Stripe money is matched as a payment, and the existing connectors are audited before anything is changed. Square's remaining role is to confirm (possibly retired, or in-person only).
- **Context for the rebuild:** BAM is leaving Detailers Roadmap / Duda for a company-owned site structured like Mint and Advanced: customers book on BAM's domain; Urable stays the technician system. Bailey believes Mint's CEO also runs MasterMobile, and that Advanced is friendly with Mint; that is his belief, not independently verified in this audit.

## 2. Competitive audit

### 2.1 Comparison

|                         | MasterMobile (mastermobilecleaning.com)            | Mint Mobile Detail (getmintmobiledetail.com)                                                       | Advanced Mobile Detailing (advancedmobile-detailing.com)                                                                                                                                              | BAM today (bamdetailingllc.com)                                                      |
| ----------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| What it is              | SaaS for detailers (not a detailer)                | Detailer, Atlanta GA, veteran-owned                                                                | Detailer, Louisville KY + S. Indiana                                                                                                                                                                  | Detailer, Lexington KY                                                               |
| Platform                | Static HTML on GitHub Pages                        | Ruby on Rails (Turbo/Stimulus, importmap) on Heroku; Ahoy first-party analytics                    | WordPress + Elementor 4.4.1 + Rank Math (LiteSpeed); booking subdomain is Next.js on Vercel                                                                                                           | Duda (irp.cdn-website.com), footer credit Detailers Roadmap                          |
| Booking                 | Sales qualifier funnel (start.html), ~12 questions | On-domain /checkout, 8 steps, starts with zip; Stripe; honeypot spam field                         | book.advancedmobile-detailing.com, 7 steps: Vehicle, Package, Add-ons, Address, Time, Contact, Pay; Square card, Apple Pay, Square gift card; slot holds; coupons; 2nd vehicle; "leave unlocked" note | book.bamdetailingllc.com 301 to app.urable.com virtual shop (off-domain)             |
| Pricing shown           | $1,500/mo                                          | Yes: from $179.99 / $244.99 / $429.99 (sedan); 4 sizes (Car, SUV, Large SUV, XL); add-ons $30–$150 | Yes: $249+ / $319+ / $449+; interior-only from $179; coating 1/2/5/9-yr from $499/$1,200/$1,500/$2,500                                                                                                | Yes: Essentials from $249; maintenance $99 bi-weekly / $149 monthly; add-ons $35–$75 |
| Deposit / policy        | n/a                                                | 25% non-refundable; reschedule with 72 h notice; $50 late fee; $30 same-day fee                    | 25% applied to total; coating deposit from $300, forfeited inside 3 days                                                                                                                              | Not stated on site                                                                   |
| Location pages          | Demo of city×service pages                         | ~35 neighborhood/city pages                                                                        | ~24 city pages + service×city (ceramic coating, paint correction, car detailing × ~8 cities)                                                                                                          | None                                                                                 |
| Blog                    | No                                                 | ~17 posts + tags                                                                                   | 12 posts (/blog) + /the-driveway guides                                                                                                                                                               | No                                                                                   |
| Schema                  | SoftwareApplication, Offer                         | AutoWash, OfferCatalog, Service, FAQPage, BreadcrumbList, City areaServed                          | AutoDetailing, AutomotiveBusiness, OfferCatalog, FAQPage, BreadcrumbList, GeoCoordinates, OpeningHours                                                                                                | AutoWash (home); FAQPage on 3 service pages                                          |
| Tracking seen in source | none found                                         | GTM-TFR7PH7, Ahoy                                                                                  | GTM-WSWJZVV2, Google Ads AW-17693510534, Meta pixel; server routes for GA session and Meta event                                                                                                      | Meta pixel; GHL chat widget; no GA4/GTM ID found                                     |
| Retention / upsell      | Review requests, partner tracking                  | Gift card ($250 gets $50 bonus), referral ($20/$20)                                                | Wash Club $85–$150/mo, detail packs $599, gift-card bonus vouchers, 24-hr guarantee                                                                                                                   | Maintenance plans, gift-card holiday bonus, 10% first responders/veterans            |
| Trust                   | ROI calculator, money-back guarantee               | 2,000+ five-star reviews, 10,000+ vehicles, Best of Atlanta, Nextdoor Favorite, Gtechniq           | 4.9 on Google · 500+ reviews, IDA certified, Gtechniq accredited, own vans                                                                                                                            | Founder story, local/charity, 95+ reviews (third-party listings)                     |

robots.txt / sitemap: MasterMobile returns 404 for both. Mint has robots.txt and a sitemap with ~120 URLs. AMD uses a Rank Math sitemap index (78 pages + 12 posts). BAM uses a Duda sitemap with 9 URLs.
Not measured: Google PageSpeed API returned 429 (rate limited) for all three sites, so Core Web Vitals are not reported. Re-run with an API key in Phase 0.

### 2.2 What they do well (to match)

1. Instant upfront pricing by vehicle size, shown on the homepage and on every service page.
2. Zip first: the booking flow opens with service-area validation and lists top neighborhoods.
3. A 25% deposit holds the slot, with plain cancellation, late and same-day rules.
4. Arrival windows (AMD: 8–10, 12–2, 4–6) instead of "sometime today."
5. "Do I need to be home?" answered up front: leave the car unlocked, invoice by text.
6. A page for every city (and service×city) with local FAQ, neighborhoods, nearby-area links and FAQPage + OfferCatalog schema.
7. Gift-card bonuses, referral credit, packs and memberships for repeat revenue.
8. Server-side tracking and source-level ROI (MasterMobile, AMD).

### 2.3 Weaknesses BAM can beat

- AMD: the ceramic page meta says "from $799" while the homepage says "from $499". The guarantee is "24-hour" on the homepage but "no time limit" on location pages. Its sitemap carries duplicate or overlapping URLs (/car-detailing/new-albany/ vs /mobile-detailing-in-new-albany-in-47150/) and leftover /home/ and /mobile-detailing-lp/ pages. The Wash Club page uses an older theme with "Get a Quote" instead of a way to book. The booking app renders client-side ("Loading the menu…").
- Mint: 8 steps (BAM can do 6). A $30 same-day fee and a non-refundable deposit create friction.
- Both: no online membership checkout (AMD's Wash Club sends visitors to a quote form).
- MasterMobile charges $1,500/mo for this stack. BAM owning its own version is a lasting cost and data advantage.

### 2.4 BAM current site (SEO preservation inventory)

URLs (all www, no trailing slash, canonical set): `/`, `/car-detailing`, `/interior-detailing`, `/exterior-detailing`, `/maintenance-detailing`, `/reviews`, `/contact-us`, `/privacy-policy`, `/terms-of-service`. Booking: `book.bamdetailingllc.com` (Cloudflare) 301 to `app.urable.com/virtual-shop/olVdEEwfde1Mfb4ymXNW`. This URL appears in Facebook posts and listings, so it must keep working.
Issues: off-domain booking breaks attribution. GET A QUOTE and BOOK NOW compete with each other. /reviews has a thin meta description ("View our satisfied customers here!") and an H1 of "See Our Work In Action". There are no city pages, even though the copy names Richmond, Berea, Nicholasville and Georgetown. There is no blog or gallery. The phone is (859) 710-1320, hours Mon–Sat 8–5.

## 3. Architecture

### 3.1 System diagram (text)

Visitor → Next.js site on Vercel (marketing pages SSG/ISR + /book app) → server API routes → Supabase Postgres (system of record) → integration_outbox → workers (Vercel Cron) → Urable (customer/vehicle/job), GoHighLevel (contact, tags, opportunity, workflows), Google Ads / Meta CAPI / GA4 (conversions).
Payments: browser Stripe Payment Element (Apple Pay, Google Pay) → PaymentIntent on the server with `Idempotency-Key` → Stripe webhooks (Stripe-Signature verified, deduped by `event.id`) → webhook_inbox. Saved payment methods (`setup_future_usage`) cover the remaining balance and documented no-show or late fees. Gift-card value is applied from a BAM-owned ledger (ADR 0017), then Stripe charges any remainder.
Accounting: Stripe and Urable already both connect to QuickBooks (confirmed 2026-12-07). The website does not write to QBO in the MVP. Recommended default (ADR 0004): Urable posts the invoice; Stripe charges are matched as payments, not booked as a second sale. The existing Stripe-QBO and Urable-QBO connectors must be audited before any of them is changed. Square is not part of the known QBO path; confirm whether it is retired or still used in person (D6b).
Ops loop: a poller reads Urable jobs (completed/canceled) → Supabase → GHL review request and reminder workflows + conversion value adjustments.

### 3.2 Source of truth per entity

| Entity                                           | Source of truth                      | Copies                                                                                                   |
| ------------------------------------------------ | ------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Visitor session, attribution touches             | Supabase                             | GA4, ad platforms (events)                                                                               |
| Lead / partial booking                           | Supabase                             | GHL contact + opportunity                                                                                |
| Customer identity (contact, consent)             | Supabase                             | GHL contact, Urable customer                                                                             |
| Vehicle                                          | Supabase                             | Urable item                                                                                              |
| Service catalog & price matrix                   | Supabase (BAM admin)                 | Urable products (mapped ids)                                                                             |
| Availability / capacity rules                    | Supabase                             | reads Urable jobs/events for conflicts                                                                   |
| Booking (pre-dispatch)                           | Supabase                             | Urable job                                                                                               |
| Job execution, technician assignment, completion | Urable                               | Supabase (polled status)                                                                                 |
| Payments (card and wallets)                      | Stripe                               | Supabase payments ledger (`payment_intent_id`, `stripe_customer_id`)                                     |
| Revenue / accounting                             | QuickBooks                           | Fed by Urable invoices and matched Stripe payments (ADR 0004); existing connectors audited, not added to |
| Messaging history                                | GHL                                  | none                                                                                                     |
| Membership plan definitions                      | Supabase                             | Stripe Billing (likely, D12 open) or Urable recurring billing                                            |
| Gift cards                                       | BAM-owned Supabase ledger (ADR 0017) | none (Stripe has no native gift cards); honor leftover Square cards only if D6b requires a sunset        |

### 3.3 Core data model (Postgres)

- `customers` (id, first_touch_id, stripe_customer_id UNIQUE, created_at); `customer_contacts` (customer_id, type, value_normalized, verified; UNIQUE(type, value_normalized)); `consents` (customer_id, channel sms/email, granted_at, source, text_version)
- `addresses` (customer_id, line1, city, zip, lat, lng, place_id); `vehicles` (customer_id, year, make, model, size_class_id, vin?)
- `service_areas` (zip PK, city, zone, travel_fee_cents, active); `size_classes` (car, suv, large_suv, xl)
- `services` (package or add-on, slug, duration_min_by_size); `prices` (service_id, size_class_id, amount_cents; UNIQUE(service_id,size_class_id)); `urable_product_map`
- `crews` (van/tech); `capacity_rules` (crew_id, weekday, windows); `blackouts`
- `slot_holds` (id, crew_id, time_range tstzrange, expires_at, session_id); `bookings` (id, idempotency_key UNIQUE, customer_id, vehicle_ids, address_id, crew_id, time_range, status [held|pending_payment|confirmed|scheduled|completed|canceled|no_show], subtotal/deposit/total cents, last_touch_id, coupon_code)
  - EXCLUDE USING gist (crew_id WITH =, time_range WITH &&) WHERE status IN ('held','pending_payment','confirmed','scheduled'), applied to a combined `reservations` table
- `booking_items` (booking_id, service_id, vehicle_id, price_cents)
- `payments` (id, booking_id, provider default 'stripe', payment_intent_id, charge_id, payment_method_id, idempotency_key UNIQUE, kind deposit/balance/refund/gift_purchase, amount_cents, status; UNIQUE(provider, payment_intent_id), UNIQUE(idempotency_key))
- `sessions` (id, anon_id, landing_url, referrer, utm_*, gclid, gbraid, wbraid, fbclid, fbc, fbp, msclkid, user_agent_hash, created_at); `touches` (session_id, customer_id, type first/last/assist)
- `conversion_uploads` (booking_id, platform, event_name, event_id, value_cents, status; UNIQUE(platform, event_name, booking_id))
- `memberships` (plan_id, customer_id, vehicle_id, status, stripe_subscription_id UNIQUE, next_service_due); `plans` — Stripe Billing is the likely billing engine (D12, still open)
- `review_requests` (booking_id UNIQUE, sent_at, channel, clicked_at); `referrals`; `gift_cards` (hashed code, original and remaining_cents, status); `gift_card_ledger` (append-only issues, bonuses, redemptions; FK to booking_id and to the funding payment_intent_id)
- `external_refs` (entity_type, entity_id, provider, external_id; UNIQUE(provider, entity_type, entity_id), UNIQUE(provider, external_id)) — providers include urable, ghl, stripe, qbo; square only if it remains in use
- `integration_outbox` (id, topic, payload, idempotency_key UNIQUE, status, attempts, next_attempt_at, last_error)
- `webhook_inbox` (provider, event_id, signature_ok, payload, received_at, processed_at; UNIQUE(provider, event_id))
- `audit_log`

### 3.4 Booking engine design

Flow (6 screens, mobile first): 1) Zip check (service_areas, with a waitlist capture when out of area) → 2) Vehicle(s): year/make/model to size class, multiple vehicles → 3) Package + add-ons with a live total → 4) Arrival window (only real availability) → 5) Address + contact + SMS consent (creates the lead; abandoned bookings go to GHL recovery) → 6) Review and pay deposit (Stripe Payment Element: card, Apple Pay, Google Pay; BAM gift-card code optional).

- Availability = capacity_rules − blackouts − reservations − Urable jobs/events imported by the poller (time off, closed, jobs booked by phone). Duration = package by size + add-ons + travel buffer by zone.
- Hold: the time-window choice creates a slot_hold (10 min TTL). The exclusion constraint rejects overlaps, and a cron job releases expired holds.
- Pricing is computed server-side only (packages/booking-core). The client total is display-only and the server recomputes it at checkout.
- Checkout: the client sends booking_idempotency_key (a UUID made when the flow starts) and the Stripe Payment Element confirmation. The server runs one transaction: verify hold → upsert customer by normalized email/phone (and create or reuse `stripe_customer_id`) → apply any gift-card balance from the BAM ledger → create booking (ON CONFLICT on idempotency_key returns the existing one) → create or reuse a PaymentIntent with `Idempotency-Key: dep_<booking_id>` and `setup_future_usage` so the card can later cover the balance or a documented no-show fee → record payment → confirm booking → enqueue outbox events (urable.create_job, ghl.upsert_contact, conversions). A retry at any point returns the same booking and PaymentIntent.
- Webhooks: `payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`, and (if Billing is used) subscription invoice events → verify `Stripe-Signature` against the endpoint secret and the raw body → webhook_inbox UNIQUE(provider, event_id) → reconcile the payments ledger.
- Urable job create: check external_refs first. If no ref exists, search Urable jobs for the customer and time to catch a job created before a crash. Then create with notes "BAM booking #id" and store the ref. Writes are disabled in staging.
- Policies (from D3): deposit %, reschedule window, late fee, rain policy, same-day rules.

### 3.5 Revenue integrity (QuickBooks)

Confirmed 2026-12-07: Stripe and Urable, not Square, are what currently connect to QuickBooks. The website will add more Stripe charges (deposits, balances, gift-card purchases, memberships). The website itself will not write to QuickBooks in the MVP.

Options (ADR 0004):

1. **Urable posts the invoice; Stripe money is matched (recommended default).** Urable remains the only system that creates invoices / sales in QuickBooks (one invoice per job). Website Stripe deposits and later balances are applied as payments against that invoice, not as a second sale. This only works if the existing Stripe-QuickBooks connector is audited and, if it currently creates Sales Receipts or income for each charge, narrowed or paused so those website charges are not also booked as sales. Confirm whether Urable can attach an already-collected Stripe PaymentIntent to a job, or only charge a new one. The public Urable Payments API records only cash, check, other, or none, and `imported: true` suppresses QuickBooks sync — that may not describe Urable's native Stripe integration.
2. **Stripe-only path.** Turn off Urable's QuickBooks sync and let Stripe (or its connector) be the only money feed into QuickBooks. Larger change to current bookkeeping; not the default.
3. **Website writes payments to QuickBooks against Urable invoices.** A third writer. Not recommended for the MVP.

Do not change any live connector until the audit (D1 remainder) is done and Bailey and the bookkeeper sign off.

### 3.6 Attribution

Capture on first page view: utm_source/medium/campaign/term/content, gclid, gbraid, wbraid, fbclid (→ fbc), _fbp, msclkid, referrer and landing page, stored in a 90-day first-party cookie and the `sessions` table. First touch is stored on the customer; last non-direct touch on the booking. Events: lead (step 5) and purchase (deposit paid), each with event_id = booking id, deduped between the browser pixel/gtag and server sends. Server-side: GA4 Measurement Protocol (transaction_id = booking id), Google Ads click conversion upload + enhanced conversions (hashed email/phone), and Meta CAPI. When Urable reports the job completed with its final invoice total, send a conversion value adjustment. A BAM dashboard shows spend, bookings, revenue and ROAS by source and campaign. Phone calls: a call-tracking number pool or a GHL number per source (D8).

### 3.7 Retention

- Maintenance plans (existing $99 bi-weekly / $149 monthly) sold online. Stripe Billing subscriptions are the likely billing engine (D12, still an open decision vs Urable recurring billing on the Enterprise plan). The next visit is auto-scheduled into a recurring slot.
- Reminders by package: interval nudges (e.g., 6–8 weeks after a full detail), seasonal campaigns (pollen in spring, road salt in winter), ceramic coating annual inspection.
- Review request through GHL 1–2 h after Urable marks the job completed, with a direct Google review link and a private feedback branch for low scores.
- Referral credit, gift cards with bonus (BAM already runs a holiday gift-card bonus), win-back at 120 days, birthday/anniversary of first detail.
- All SMS go through GHL with stored consent (A2P 10DLC registered, opt-out honored).

### 3.8 Security

- RLS on every table. anon has insert-only access through RPCs for sessions; PII tables are deny-all to anon and readable only by the service role from server routes. Admin uses Supabase Auth with MFA and a role claim.
- Secrets (Stripe secret or restricted key, Stripe webhook secret, Urable key, GHL PIT, Google/Meta tokens, Supabase service role) live only in Vercel env vars, separate for preview and production. They are never prefixed NEXT_PUBLIC except the Stripe publishable key. Rotate on a schedule (GHL PIT every 90 days) and use least-privilege scopes (a Stripe restricted key limited to Payments, Customers, and Billing if needed).
- All vendor calls are server-side. Webhook signatures are verified with constant-time comparison. Public endpoints have rate limits and bot protection (Turnstile/honeypot).
- PII minimization: no card data ever stored. Logs redact email and phone. Ad uploads use hashed identifiers only. Data retention policy and a privacy policy update (confirm with counsel; Kentucky's consumer data privacy law took effect 2026-01-01, applicability depends on thresholds).

### 3.9 Environments

local (Supabase CLI, Stripe test-mode keys, mocks for Urable/GHL) → preview (a Vercel preview per PR against a staging Supabase project, Stripe test mode, Urable writes off, GHL test sub-account if available) → production (main branch, protected; live Stripe keys only here; migrations via CI; feature flags for booking cutover).

### 3.10 Repo structure

```
bam-growth-engine/
  apps/web/                # Next.js App Router
    app/(marketing)/       # SSG/ISR pages, MDX content
    app/book/              # booking flow (noindex steps)
    app/admin/             # catalog, capacity, bookings (auth)
    app/api/               # checkout, holds, availability, webhooks/{square,ghl,qbo}, cron/*
  packages/ui/             # design system (Tailwind, accessible components)
  packages/booking-core/   # pricing, availability, policies (pure TS + tests)
  packages/integrations/   # stripe, urable, ghl, qbo, google-ads, meta, ga4 clients
  packages/db/             # generated Supabase types, queries
  supabase/migrations/     # SQL migrations, RLS policies, seed
  docs/adr/  docs/runbooks/
  .github/workflows/       # lint, typecheck, unit, e2e (Playwright), lighthouse, migrations
```

### 3.11 ADRs

See `docs/adr/` (0001–0017): Supabase as system of record; Next.js monorepo on Vercel; Stripe Payment Element and PaymentIntents with idempotency keys (ADR 0003, decided 2026-12-07); Urable invoices with matched Stripe payments in QuickBooks (ADR 0004, recommended, pending audit); transactional outbox; webhook inbox dedupe (Stripe-Signature + event.id); DB-level double-booking prevention; Urable API behind a flag; GHL as messaging engine; first-party attribution + server-side conversions; BAM-owned catalog mapped to Urable; cents/UTC; secrets & PII; three environments; SEO URL parity; performance/a11y budgets; BAM-owned gift-card ledger (ADR 0017). Stripe Billing for memberships is the likely option and remains an open decision (D12).

## 4. Implementation roadmap (relative weeks are estimates)

| Phase                             | Weeks (est.) | Deliverables                                                                                                                                                                  | Exit criteria                                                                                                                                   |
| --------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 0. Discovery & dependencies       | 0–2          | Access to accounts; pricing/capacity sheet; current revenue flow map; GSC/GA4 baseline export; full crawl of current site; PSI baseline                                       | Dependencies D1–D7 resolved or a decision recorded; ADRs approved                                                                               |
| 1. Foundation                     | 2–4          | BAM-owned GitHub org, Vercel team, Supabase staging/prod; CI; design system; schema v1 + RLS; analytics baseline (GA4/GTM, consent)                                           | Preview deploys working; RLS tests pass; Lighthouse CI gate active                                                                              |
| 2. Marketing site + SEO migration | 4–9          | 9 parity pages + new service, area, pricing, FAQ, gallery and gift card pages; schema; redirect map; content                                                                  | Staging sign-off; redirect tests 100%; CWV budgets met; launch with "Book" still on Urable virtual shop; GSC monitored 4 weeks                  |
| 3. Booking engine MVP             | 7–13         | Zip, vehicle, pricing, availability, holds, Stripe Payment Element deposit (test mode → live), confirmation, admin catalog/capacity                                           | E2E tests incl. concurrent double-book and PaymentIntent retry tests; 20+ staged test bookings; soft launch behind a flag on a share of traffic |
| 4. Integrations                   | 11–16        | Outbox workers; Urable customer/vehicle/job create; Urable completion poller; GHL contact/opportunity/tags; Stripe webhook reconciliation; QBO connector audit follow-through | 0 duplicates in a 2-week parallel run; bookkeeper confirms invoices are not double-posted                                                       |
| 5. Attribution                    | 12–17        | Session capture; GA4 MP, Google Ads offline/enhanced, Meta CAPI; source ROI dashboard; call tracking                                                                          | Match rate checks; conversions visible in ad platforms; dashboard reconciles to Stripe deposits                                                 |
| 6. Retention                      | 15–20        | Memberships online; reminder and win-back workflows; review requests; referral; gift cards                                                                                    | Review request sent for over 95% of completed jobs; membership signup end-to-end in production                                                  |
| 7. Optimization                   | 20+          | A/B tests on booking steps; service×city pages; blog cadence; funnel drop-off analytics                                                                                       | Ongoing KPIs: booking conversion rate, average ticket, CAC by source, repeat rate                                                               |

## 5. Recommended sitemap

Keep (same path, 200): `/`, `/car-detailing`, `/interior-detailing`, `/exterior-detailing`, `/maintenance-detailing`, `/reviews`, `/contact-us`, `/privacy-policy`, `/terms-of-service`.

| URL                                                                                                                                                          | Purpose                                                 | Primary keyword                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- | -------------------------------------- |
| /                                                                                                                                                            | Home: pricing preview, book CTA, trust                  | mobile detailing lexington ky          |
| /book (+ /book/confirmed, /my-booking)                                                                                                                       | Booking app (steps noindex)                             | —                                      |
| /pricing                                                                                                                                                     | Full price matrix by vehicle size                       | car detailing prices lexington ky      |
| /services                                                                                                                                                    | Hub                                                     | auto detailing services lexington      |
| /car-detailing (keep)                                                                                                                                        | Full interior + exterior packages                       | car detailing lexington ky             |
| /interior-detailing (keep)                                                                                                                                   | Interior packages                                       | interior car detailing lexington ky    |
| /exterior-detailing (keep)                                                                                                                                   | Exterior packages                                       | exterior car detailing lexington ky    |
| /maintenance-detailing (keep)                                                                                                                                | Membership plans + online signup                        | maintenance detailing lexington ky     |
| /ceramic-coating*                                                                                                                                            | Coating tiers, consult/deposit                          | ceramic coating lexington ky           |
| /paint-correction*                                                                                                                                           | Paint correction                                        | paint correction lexington ky          |
| /headlight-restoration*, /pet-hair-removal*, /stain-odor-removal*                                                                                            | Add-on landing pages                                    | [service] lexington ky                 |
| /fleet-detailing*                                                                                                                                            | Commercial/fleet leads                                  | fleet detailing lexington ky           |
| /service-areas                                                                                                                                               | Area hub + zip checker                                  | mobile detailing near me central ky    |
| /service-areas/georgetown-ky, /nicholasville-ky, /richmond-ky, /berea-ky, /versailles-ky, /winchester-ky, /paris-ky, /wilmore-ky, /midway-ky, /frankfort-ky* | City pages with local FAQ                               | mobile detailing [city] ky             |
| /service-areas/lexington/[neighborhood] (phase 7)                                                                                                            | Hamburg, Chevy Chase, Masterson Station, etc.           | car detailing [neighborhood] lexington |
| /memberships                                                                                                                                                 | 301 → /maintenance-detailing                            | —                                      |
| /gift-cards                                                                                                                                                  | Buy gift cards (BAM ledger, paid with Stripe; ADR 0017) | car detailing gift card lexington      |
| /reviews (keep)                                                                                                                                              | Reviews + Review schema (first-party only)              | bam mobile detailing reviews           |
| /gallery                                                                                                                                                     | Before/after by service                                 | —                                      |
| /faq                                                                                                                                                         | FAQPage                                                 | —                                      |
| /blog, /blog/[slug]                                                                                                                                          | Local guides (KY pollen, salt, coating costs)           | long-tail                              |
| /about                                                                                                                                                       | Founder story, community, living wage                   | —                                      |
| /guarantee, /first-responders-veterans, /referral, /careers                                                                                                  | Trust/offers                                            | —                                      |
| /contact-us (keep)                                                                                                                                           | Contact + quote                                         | —                                      |
| /cancellation-policy, /sms-terms, /accessibility, /privacy-policy (keep), /terms-of-service (keep)                                                           | Legal                                                   | —                                      |
| \* only if BAM offers it (D3).                                                                                                                               |

Redirect strategy: keep every current path unchanged (no 301 needed). Keep the www host and no trailing slash, and 301 the non-www, trailing-slash, http and uppercase variants to the canonical form. `book.bamdetailingllc.com/*` → 301 to `https://www.bamdetailingllc.com/book` (preserve UTMs). Keep the Urable virtual shop live as a fallback for 60 days. Before cutover, export GSC top pages, queries and backlinks and crawl the live site to catch any unlisted URL. Map each one in `redirects.ts` with CI tests. Submit the new sitemap, then monitor coverage, rankings and 404s for 4–6 weeks. Duda image URLs do not need redirects.

## 6. Unresolved dependencies (priority order)

1. **D1 Revenue flow today — partially answered (2026-12-07).** Bailey confirmed that Stripe and Urable, not Square, are what currently connect to QuickBooks. Still required before ADR 0004 is locked and before any connector is changed: the exact Stripe-QuickBooks connector or app name and which QBO objects it creates; which objects Urable's QBO sync creates and when; who reconciles today; how deposits vs completed-job revenue should appear; and whether gift-card purchases are booked as income (they should be a liability until redeemed).
2. **D2 Urable access**: plan tier (Pro adds online booking + QBO; Enterprise adds recurring billing), an admin able to create a scoped API key (Settings → Developer → API Keys), confirmation that field-job create works for BAM's setup, whether a test/staging account is available, how phone-booked jobs are entered, **and whether Urable already processes card payments itself and through which processor** (Stripe vs something else; virtual shop, text-to-pay, in-person readers). Also: can Urable attach an already-collected Stripe PaymentIntent to a job?
3. **D3 Pricing & policy sheet**: packages × vehicle sizes, add-ons, durations, ceramic/paint correction offerings, deposit %, cancellation/reschedule/late/rain rules, travel fees, discounts (10% first responders/veterans).
4. **D4 Service area & capacity**: zip list or radius, number of vans/techs, working hours, arrival windows, max jobs/day, buffers, same-day rules.
5. **D5 Web & search access**: domain registrar + Cloudflare DNS (book subdomain), the Duda/Detailers Roadmap contract (content and ownership, cancellation timing — BAM is leaving that firm for an owned site), Google Search Console, GA4, Google Business Profile.
6. **D6 Stripe**: account owner access, test-mode and live keys, a restricted API key (Payments, Customers, Billing if needed), webhook signing secret, Apple Pay domain verification in the Stripe Dashboard, and **the current Stripe-QuickBooks connector name or app**. Confirm whether website charges, payouts, or both sync today.
   6b. **D6b Square (do not assume retired).** Confirm whether the Square account is unused, used only in person, or still connected to anything (gift cards, readers, a leftover QBO link). Not the website processor.
7. **D7 GoHighLevel**: plan, sub-account, permission to create a Private Integration token (contacts, opportunities, calendars-read and conversations scopes), existing pipelines, custom fields, workflows, A2P 10DLC status.
8. **D8 Ad accounts**: Google Ads and Meta Business ownership (pixel 1488619209703808), existing conversion actions, call-tracking preference.
9. **D9 Brand assets**: logo source files, colors, fonts, photo/video library, permission to show reviews.
10. **D10 Legal**: updated privacy/terms, SMS consent text, cancellation policy, privacy-law review, gift-card expiry / escheatment.
11. **D11 Ownership accounts**: a BAM-owned GitHub org, Vercel team and Supabase org (billing in BAM's name).
12. **D12 Membership billing system** (open decision): Stripe Billing subscriptions are the likely option; alternative is Urable recurring billing (Enterprise). Flagged, not decided.
13. **D13 Gift cards** (ADR 0017, proposed): confirm the BAM-owned Supabase ledger (Stripe has no native gift-card product), bonus rules, and whether any existing Square gift cards must be honored during a sunset.

## 7. API research notes (public sources)

- **Urable**: "Urable Public API" v1.0 OpenAPI spec at https://app.urable.com/docs/ (openapi.yaml), linked as "API Reference" (api.urable.com) from urable.com. Scoped API keys are created by an admin in Settings → Developer → API Keys and sent as Bearer or x-api-key. 2,500 requests/min per key. Cursor pagination. Amounts in cents, times in Unix ms. Endpoints: customers (filter by email), items (vehicles, VIN lookup), products/services, categories, jobs (create field or shop jobs with start/end, line items, userIds, notes; always created unpaid; the confirmation SMS is suppressed unless deployScheduledMessage), events (meeting, time off, closed), orders, payments (record only cash, check, other or none; `imported` suppresses QuickBooks sync), proposals, users, resources, hours. **No webhooks and no idempotency keys appear in the spec.** Zapier app: https://zapier.com/apps/urable/integrations. Plans (urable.com/pricing): Express $70, Pro $110 (online booking, QuickBooks integration), Enterprise $183 (recurring billing); Square and Stripe integration on all tiers.
- **GoHighLevel**: API v2 at services.leadconnectorhq.com with Private Integration tokens (scoped, static, rotate ~90 days) or OAuth. API v1 reached end of support on 2025-12-31. Scopes cover contacts, opportunities, calendars (free-slots), conversations and webhooks. Workflows support inbound webhook triggers and outbound webhook actions. Sources: https://help.gohighlevel.com/support/solutions/articles/155000003054 and https://github.com/GoHighLevel/highlevel-api-docs/blob/main/docs/oauth/Scopes.md. Plan inclusion per third-party guides: Starter and Unlimited include basic (sub-account) API access.
- **Stripe** (website processor, ADR 0003 decided): Payment Element and Checkout support card, Apple Pay, Google Pay and other wallets. PaymentIntents (and almost all write APIs) accept an `Idempotency-Key` header; a retry with the same key and the same body returns the original object. Payment methods can be saved with `setup_future_usage` for later off-session charges (balance, no-show). Webhooks are signed with the `Stripe-Signature` header; verify with the endpoint secret against the raw body, then dedupe by `event.id`. Stripe Billing handles subscriptions. Stripe has no native gift-card / stored-value product. Sources: https://docs.stripe.com/payments/payment-element, https://docs.stripe.com/api/idempotent_requests, https://docs.stripe.com/webhooks/signatures, https://docs.stripe.com/billing/subscriptions/overview.
- **Square** (to confirm: possibly retired, or in-person only; not the website processor): Web Payments SDK and Gift Cards exist, and were the original Phase 0 assumption. Do not delete or disconnect any Square account until D6b is answered. Older notes: CreatePayment uses `idempotency_key`; webhooks use `x-square-hmacsha256-signature`.
- **QuickBooks Online**: a `requestid` query parameter makes writes idempotent (unique per realm, ≤50 chars). Webhooks now use the CloudEvents format (migration deadline 2026-07-31), are signed with HMAC `intuit-signature`, must be acknowledged within 3 s, and should be backed by Change Data Capture polling. Sources: https://developer.intuit.com/app/developer/qbo/docs/learn/learn-basic-field-definitions, https://hookdeck.com/webhooks/platforms/guide-to-quickbooks-webhooks-features-and-best-practices.

## Changelog

- 2026-12-07 (America/New_York): First Phase 0 audit and architecture published (Square was the proposed website processor).
- 2026-12-07 (America/New_York), later the same day: Bailey confirmed Stripe and Urable (not Square) are connected to QuickBooks today, and decided the website will take deposits and payments through Stripe. Architecture, data model, deposit flow, memberships, gift cards, ADR 0003 (now decided), ADR 0004 (recommended Option A, pending connector audit), ADR 0017 (gift-card ledger), and dependencies D1 (partially answered), D2, D6, D6b, D12 and D13 were updated. Square is retained as "to confirm: possibly retired or in-person only." No live system was changed.
