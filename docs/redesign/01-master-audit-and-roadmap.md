# Master audit and roadmap

Date: 2026-12-12. Branch `cursor/bam-site-redesign-cde0`. Staging only. `PRODUCTION` is false. Nothing here authorizes a production deploy, a live charge, or an invented fact.

## Current state

### Already real

- Marketing site on Next.js App Router with BAM Blue `#364E9B`, accent `#C82532`, Cyberion headlines, and Ubuntu body.
- Homepage: hero, trust, how it works, vehicle selector (year, make, model via NHTSA, size override), before/after slider, reviews, crew, community, FAQ, book / call / text.
- Urable prices in `packages/db/src/offers.ts`, in cents, by size. Confirmed by Bailey on 2026-12-08.
- Policies Bailey confirmed on 2026-12-09, in one object: `policies` in `packages/db/src/catalog.ts`. Weather, 25% deposit, electronic balance, 72-hour forfeiture, gift-card rules, service-area cities, vehicle access, unnamed military and first-responder discounts, 24-hour satisfaction guarantee, community line.
- Google reviews with original wording. Public count is the single value `googleReviewCountLabel` (`100+`). No `aggregateRating` in JSON-LD.
- Approved photos in `apps/web/public/images`. Plates blurred. Face photos approved.
- Booking: seven steps, 10-minute hold, overlap rule, idempotency, optional access instructions (stored, not logged or returned). Staging charges $1.00 and labels it. Deposit step also shows the real 25%.
- ZIP list is a TODO. A ZIP outside the list can still be booked, with a confirmation note.
- URL parity, redirects, sitemap, and noindex while production is off.

### Placeholder or unfinished

- Booking order is still service → ZIP → size → add-ons → time → contact → deposit. The target journey starts with the vehicle and ends with Urable sync and recovery. That is not built.
- One vehicle per booking. No condition questions, no recommendation engine, no itemized multi-vehicle summary.
- Availability is a shared window grid. Durations are one number per service, not per size, so the calendar does not yet reserve the real job length.
- Gift cards, maintenance plans, referrals, fleet, and memberships are pages or schema only. They are not checkout.
- Exterior Essentials ($149 on the old site) is not in Urable and is not bookable.
- Admin is a stub. Staff cannot edit prices.
- City pages exist for towns beyond the named list (Berea, Paris, Wilmore, Midway, Frankfort). Copy treats them as surrounding communities. Exact ZIPs are not final.
- Legal pages (privacy, SMS) still need a lawyer. The customer text no longer says “draft.”
- Named portraits of Connor, Hayden, and Bailey are not in the photo set. The approved photos are unlabeled.
- Bailey confirmed on 2026-12-12 that the street address `2635 Calgary` must not appear on the site. A search of the repo found no street address in the footer, contact page, or LocalBusiness JSON-LD. Do not add one. The business record stays city and region only.

### Architecture and dependencies

pnpm workspace. `apps/web` is Next.js 16, React 19, Tailwind 4, Stripe.js. `packages/booking-core` is pure TypeScript (quote, holds, engine, attribution, gift-card math). `packages/db` is the catalog, reviews, and the Postgres client. `packages/integrations` is flags plus a Stripe test gateway and an outbox that does not call the networks. `packages/ui` is a button. Postgres migrations live in `supabase/migrations`. There is no paid vehicle API. Model names come from the public NHTSA vPIC route.

### Integrations

| System                        | State                                                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Stripe                        | Test-mode code paths. Live keys are refused. Staging deposit is $1.00.                                                   |
| Urable                        | Prices were read from the public shop. Writes are flagged off. No sync on confirm.                                       |
| GoHighLevel                   | Flag off. No SMS or email sends.                                                                                         |
| QuickBooks                    | Flag off. No writes.                                                                                                     |
| Google Ads, Meta CAPI, GA4 MP | Flags off. Stubs only.                                                                                                   |
| Analytics                     | Client events exist and stay off unless the public flag is on. They must also require production so staging cannot leak. |

### Technical debt

- The booking UI and the engine still assume one service and one size. A 15-step journey would be a new flow on the same hold and idempotency rules, not a rewrite of the database constraint.
- `kind: 'package'` remains an internal code name. Customer copy says service.
- Durations are not by size, so “verified availability” would invent minutes if built now.
- JSON-LD area served used every city page, including towns Bailey did not name. Day 1 limits the structured data to the confirmed cities.
- The default layout description still talked like a staging note. Day 1 replaces it with the public sentence.
- Access instructions are stored and must never be added to analytics payloads.

### Design and experience

Desktop can carry a long nav. Mobile depends on the menu plus a sticky Book online bar. Service routes existed but dumped inclusions in the open, so a first visit was a wall of bullets. The homepage selector is the price tool. The dedicated pages were not the comparison. Touch targets on primary buttons are 44px or taller. Yellow stays on the dark “why BAM” block. No stock photos.

### Marketing, analytics, and SEO gaps

- No GTM container, GA4 property, Search Console, Meta pixel, Clarity, or OpenAI ads pixel is installed. That is correct until Bailey provides IDs and production is on.
- Events were unnamed `section_view` / `cta_click` blobs. There was no event id, no UTM fields, and no PII strip.
- Staging robots already disallowed `/`. Production rules did not name `OAI-SearchBot` or `OAI-AdsBot`.
- Canonicals and titles exist per path. Heading order on service pages was an `h1` plus many open `h2`s, with no comparison heading.

### Still needed from Bailey

- Final ZIP list.
- Whether “heated extraction” matches the tool on the van.
- Lawyer review of privacy and SMS.
- Cyberion license.
- Named photos of Connor, Hayden, and Bailey if those names should sit on portraits.
- Analytics property IDs, only when production tracking is wanted.
- Duration by vehicle size, before the calendar can block the real job length.
- Gift-card amounts if this site should sell them. Rules are known. Checkout stays off.

### Safe to ship now

Service-page structure, nav links, heading and schema cleanup, robots rules, and a typed event layer that refuses to send unless production and the analytics flag are both on. Not safe to ship: live payments, Urable or GHL writes, a made-up duration model, discount amounts, or new review counts.

## Roadmap

Scores are relative: impact and urgency are High, Medium, or Low. Effort is the amount of code and the decisions still missing.

### Phase 1 — Website foundation

| Work                                                                        | Impact | Effort | Urgency | Depends on              | Risk                                                           |
| --------------------------------------------------------------------------- | ------ | ------ | ------- | ----------------------- | -------------------------------------------------------------- |
| Dedicated full, interior, and exterior pages with comparison and accordions | High   | Medium | Now     | Catalog already exists  | Low. Prices stay in `offers.ts`.                               |
| Header and mobile links to those pages                                      | High   | Low    | Now     | The routes              | Low.                                                           |
| Homepage hierarchy and service pathways                                     | High   | Low    | Now     | Photos already approved | Low.                                                           |
| Titles, headings, canonicals, LocalBusiness JSON-LD                         | High   | Low    | Now     | Verified facts only     | Medium if areaServed overclaims. Limited to named cities.      |
| Staging `Disallow: /`, production allow for OAI bots on public pages        | High   | Low    | Now     | `PRODUCTION` flag       | Low if the staging branch stays false.                         |
| Typed analytics events, off on staging                                      | Medium | Medium | Now     | None for the scaffold   | High if the gate is only the public flag. Both flags required. |

### Phase 2 — Booking engine

Target journey, not built today: ZIP or address, year/make/model, class and price, interior/exterior/full, compare, condition and pet hair and stains, recommendations and add-ons, itemized summary, verified availability, contact and location, policies, 25% deposit, confirmation, Urable sync, abandoned recovery. Multi-vehicle. Keep idempotency.

| Work                                       | Impact | Effort | Urgency | Depends on                             | Risk                                                                |
| ------------------------------------------ | ------ | ------ | ------- | -------------------------------------- | ------------------------------------------------------------------- |
| Reorder steps to vehicle first             | High   | Medium | Next    | Current wizard                         | Medium. Hold and quote must stay server-side.                       |
| Condition questions and add-on suggestions | High   | Medium | Next    | Which add-ons apply to which condition | Medium if a suggestion invents a price.                             |
| Multi-vehicle                              | Medium | High   | Later   | Quote and hold model                   | High. The exclusion constraint is per crew window, not per vehicle. |
| Availability by duration                   | High   | High   | Blocked | Duration per size from Bailey          | High if minutes are guessed.                                        |
| Urable sync on confirm                     | High   | High   | Blocked | Urable write credentials and a mapping | High. Flag stays off.                                               |
| Abandoned recovery                         | Medium | High   | Blocked | GHL, consent copy, lawyer              | High. No sends on staging.                                          |

### Phase 3 — Analytics and search

| Work                                                            | Impact | Effort | Urgency   | Depends on                              | Risk                                                                           |
| --------------------------------------------------------------- | ------ | ------ | --------- | --------------------------------------- | ------------------------------------------------------------------------------ |
| Wire the typed events to GTM and GA4                            | High   | Medium | After IDs | Bailey’s container and property         | High if staging events share the production property.                          |
| Google Ads and Meta, with one `event_id` for browser and server | High   | High   | After IDs | CAPI token, enhanced conversions policy | High. PII must stay hashed and off the client payload.                         |
| Search Console, sitemap on the production host                  | Medium | Low    | At launch | Production URL                          | Low.                                                                           |
| OpenAI ads pixel and server events, plus OAI bots in robots     | Medium | Medium | At launch | Vendor docs and an ID                   | Medium. Robots rules ship now. The pixel does not.                             |
| Clarity                                                         | Low    | Low    | Later     | Project id                              | Low. Session replay can capture the access-note field. Mask it before install. |
| Booked versus completed revenue                                 | High   | High   | Later     | Urable or Stripe balance events         | High if the $1.00 test charge is counted as revenue.                           |

Production URL plan: keep this host noindex. When Bailey points the real domain, set `PRODUCTION=true` and `NEXT_PUBLIC_SITE_URL` to the live origin, confirm robots allows OAI-SearchBot and OAI-AdsBot on marketing URLs only, and submit the sitemap in Search Console. Do not turn analytics on in the same change as the DNS cutover until a test event is checked in a non-production property.

### Phase 4 — Admin and retention

| Work                                             | Impact | Effort | Urgency | Depends on                                     | Risk                                           |
| ------------------------------------------------ | ------ | ------ | ------- | ---------------------------------------------- | ---------------------------------------------- |
| Staff edit of prices, add-ons, areas, and promos | High   | High   | Later   | Auth for Bailey’s staff                        | High. A public admin would change live prices. |
| Attribution, CAC, abandonment, repeat rate       | High   | High   | Later   | Ad costs and a stable customer id              | Medium.                                        |
| Maintenance memberships                          | Medium | High   | Blocked | Billing decision and Urable or Stripe plan ids | High. The $99 and $149 plans are not bookable. |

## Day 1 ship list

The pages, nav, schema, robots, and event scaffold in this commit. Booking order, Urable, and pixels wait.
