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

- Production GTM container `GTM-MJ9B24QZ` is the company container (Bailey, 2026-12-12). It is unpublished. The tag, the noscript iframe, and any call to googletagmanager.com stay off unless `PRODUCTION=true` and `NEXT_PUBLIC_ANALYTICS_ENABLED=true`. A staging container id is reserved and ignored. Inside that container only: GA4 `G-KX1PPS0SP0` on Initialization - All Pages, OpenAI measurement pixel `DBK2xouT9xztehK3DBDZvg`, and Microsoft Clarity project `zs4z26b653` with strict masking on the custom trigger `clarity_ready`. Google Ads and GA4 are linked, with auto-tagging on, and Search Console ownership is verified. Meta is pending account ownership and verification. The Next.js app does not load `googletagmanager.com/gtag/js`, `clarity.ms`, the OpenAI pixel, or a Meta snippet. `clarity_ready` is pushed only in production, with analytics consent granted, on a public page. A move from that page into `/book` reloads the document so Clarity cannot keep recording. Staging never starts Clarity, so booking navigation stays a normal client transition.
- Priority growth markets (Georgetown 40324, Midway 40347, Paris 40361, Versailles 40383, Richmond 40475, Nicholasville 40356, Winchester 40391) get complimentary travel through 30 unrounded road miles. Every other ZIP uses 25. The audited miles in `service-area-zips.ts` stay as measured. A ZIP that spans zones does not show a firm fee until the service address is routed. Before launch, replace the public OSRM demo server with a production routing and geocoding provider after Bailey approves the terms, privacy, cost, rate limits, and uptime. Do not add a paid routing API before that approval.
- Events were unnamed `section_view` / `cta_click` blobs. There was no event id, no UTM fields, and no PII strip.
- Staging robots disallow `/` for `*`, `OAI-SearchBot`, `OAI-AdsBot`, and `GPTBot`. Production allows those bots on public pages and blocks `/admin`, `/api`, `/book`, and `/my-booking`. A unit test covers `robotsPolicy` and checks that `robots.ts` names `GPTBot`. It does not render `robots.txt` or the HTML robots tags. That suite is the workstream below.
- Canonicals and titles exist per path. Heading order on service pages is an `h1` plus section `h2`s. Nothing in CI yet asserts that every public route has a unique title, one `h1`, a canonical, or a non-empty image `alt`.

### Still needed from Bailey

- Final ZIP list.
- Whether “heated extraction” matches the tool on the van.
- Lawyer review of privacy and SMS.
- Cyberion license.
- Named photos of Connor, Hayden, and Bailey if those names should sit on portraits.
- GA4 `G-KX1PPS0SP0` stays inside GTM. Do not mount it in Next.js.
- Duration by vehicle size, before the calendar can block the real job length.
- Gift-card amounts if this site should sell them. Rules are known. Checkout stays off.

### Safe to ship now

Service-page structure, nav links, heading and schema cleanup, robots rules, and a typed event layer that refuses to send unless production and the analytics flag are both on. Not safe to ship: live payments, Urable or GHL writes, a made-up duration model, or new review counts. The confirmed 10% multi-vehicle discount is in the catalog.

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

Target journey: ZIP or address, vehicle size, condition, service, add-ons, multi-vehicle price summary, contact with an explicit save, appointment, policies, 25% deposit, confirmation, Urable sync. Keep idempotency.

**Progressive booking persistence, on staging now.** The approved checkout is seven steps. Contact is step 2, before personalized prices. Details are stored only when that form is submitted. Follow-up and marketing are two separate unchecked boxes, and marketing is not required. The resume link is `/book?resume=<token>`, hashed and expired after 7 days, with no personal details in the URL. Opt-out and completion stop follow-up. Saved bookings are purged after 30 days. Gate codes and card data are not in the saved record. GoHighLevel dedupes by email or phone and by saved-booking id, and it does not call the network while `PRODUCTION` is false. Still pre-launch: live GoHighLevel credentials and turning the follow-up workflow on. This does not depend on Clarity's masking. The booking pages are excluded from Clarity, and contact fields are masked in the markup as a second line of defense.

| Work                                       | Impact | Effort | Urgency | Depends on                             | Risk                                                                |
| ------------------------------------------ | ------ | ------ | ------- | -------------------------------------- | ------------------------------------------------------------------- |
| Reorder steps to vehicle first             | High   | Medium | Next    | Current wizard                         | Medium. Hold and quote must stay server-side.                       |
| Condition questions and add-on suggestions | High   | Medium | Next    | Which add-ons apply to which condition | Medium if a suggestion invents a price.                             |
| Multi-vehicle                              | Medium | High   | Later   | Quote and hold model                   | High. The exclusion constraint is per crew window, not per vehicle. |
| Availability by duration                   | High   | High   | Blocked | Duration per size from Bailey          | High if minutes are guessed.                                        |
| Urable sync on confirm                     | High   | High   | Blocked | Urable write credentials and a mapping | High. Flag stays off.                                               |
| Abandoned recovery                         | Medium | High   | Staging done | Live GHL credentials and workflow on | High. No sends while `PRODUCTION` is false. Lawyer still reviews the SMS line. |

### Phase 3 — Analytics and search

| Work                                                            | Impact | Effort | Urgency         | Depends on                                                            | Risk                                                                           |
| --------------------------------------------------------------- | ------ | ------ | --------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Wire the typed events to GTM and GA4                            | High   | Medium | Container ready | `GTM-MJ9B24QZ` stays unloaded until production and the analytics flag | High if staging events share the production property. The loader refuses that. |
| Google Ads and Meta, with one `event_id` for browser and server | High   | High   | After IDs       | CAPI token, enhanced conversions policy                               | High. PII must stay hashed and off the client payload.                         |
| Search Console, sitemap on the production host                  | Medium | Low    | At launch       | SEO validation gate, then the production URL                          | Low. Submit only after that gate is green.                                     |
| OpenAI ads pixel and server events, plus OAI bots in robots     | Medium | Medium | Id recorded     | Pixel `DBK2xouT9xztehK3DBDZvg` stays inside GTM                     | Medium. Robots rules ship now. Next.js does not load the pixel.                 |
| Clarity                                                         | Low    | Low    | Trigger ready   | Project `zs4z26b653`, strict masking, trigger `clarity_ready`        | Low if `/book` stays out. The route guard reloads into booking.                |
| Booked versus completed revenue                                 | High   | High   | Later           | Urable or Stripe balance events                                       | High if the $1.00 test charge is counted as revenue.                           |

Production URL plan: keep this host noindex. When Bailey points the real domain, set `PRODUCTION=true` and `NEXT_PUBLIC_SITE_URL` to `https://www.bamdetailingllc.com`, confirm the automated technical SEO validation gate is green, and submit the sitemap in Search Console. Do not turn analytics on in the same change as the DNS cutover until a test event is checked in a non-production property. Do not deploy from this document. `PRODUCTION` stays false on this branch.

### Workstream — Automated technical SEO validation

Bailey asked for this on 2026-12-12. It is a CI gate on the redesign branch, not a production deploy and not a change to `main`. The suite runs inside the existing `pnpm test` step of `.github/workflows/ci.yml`. A failure fails verify. No new check, no call to Google, and no live host.

| Work                                     | Impact | Effort | Urgency       | Depends on                                                                 | Risk                                                                                        |
| ---------------------------------------- | ------ | ------ | ------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Automated technical SEO validation in CI | High   | Medium | Before launch | `publicPaths`, `robots.ts`, `sitemap.ts`, `localBusiness()`, catalog facts | Medium. A source-string check can pass while the rendered tag is wrong. Render the outputs. |

What already exists, and is not this gate: `robotsPolicy` rejects indexing when production is off and blocks `/book`, `/admin`, and `/api` when it is on. `schema.test.ts` checks the LLC name, both schema types, no `aggregateRating`, and `areaServed` against Frankfort. Those stay. The gate adds the six suites below.

**1. Metadata.** For every public marketing route in `publicPaths` that is not `noindex`: the rendered `<title>` and meta description are non-empty, unique across those routes, and match that route’s `title` and `description`. Exactly one `h1`. Following headings do not skip a level. Every content image has non-empty `alt` text. The before/after slider currently sets `alt=""` and puts the words in the caption. The gate fails until each photo has an `alt`, or the test treats that caption as the alternative and the image is marked decorative on purpose.

**2. Canonical tags.** Each public marketing page renders one self-referencing canonical. With production settings, the host is `https://www.bamdetailingllc.com` and the path is that page’s path (`/` for home). Staging may use the preview origin. It must not advertise the production host as an indexable URL while `PRODUCTION` is false.

**3. XML sitemap.** `sitemap()` returns valid sitemap entries. The set includes every public marketing route and excludes `/admin`, `/api`, `/book`, `/my-booking`, and any `publicPaths` entry with `noindex: true` (the two blog outlines). In the production case, each `<loc>` uses `https://www.bamdetailingllc.com` and matches that page’s canonical. `lastModified` is not a pass/fail field.

**4. robots.txt.** Call `robots()` with the flag toggled, not a string search of the file alone. When `PRODUCTION` is false, `*`, `OAI-SearchBot`, `OAI-AdsBot`, and `GPTBot` each get `Disallow: /`. When `PRODUCTION` is true, those same agents are allowed on `/` and disallowed on `/admin`, `/api`, `/book`, and `/my-booking`, and the sitemap URL is on the production host.

**5. JSON-LD.** Parse the rendered `AutoDetailing` / `LocalBusiness` object. Required: `@context`, `@type` containing both types, `name` equal to `business.legalName`, `url`, `telephone`. `address` has locality, region, and country only. It must not contain `streetAddress`, `2635`, or `Calgary`. `areaServed` is exactly `servedCityNames` (Lexington, Richmond, Nicholasville, Georgetown, Versailles, Winchester, Mt. Sterling). Hours match `business.hours`: Monday–Saturday 08:00–17:00, Sunday closed. No `aggregateRating`, no `reviewCount`, and no rating or car-count string that is not already in the catalog. Description text is compared to the catalog claims, not to a new sentence invented in the test.

**6. Indexing by environment.** With `PRODUCTION` false, every public response carries `noindex, nofollow` in the robots meta tag and in `X-Robots-Tag` (set in `proxy.ts` today). With `PRODUCTION` true, public marketing routes are indexable and followable. `/admin`, `/book`, `/my-booking`, and the `noindex` paths stay `noindex, nofollow` in both environments. `/api` stays out of the sitemap and disallowed in production robots. Tests set the env for one case and reset it so a later test cannot inherit `PRODUCTION=true`.

**CI gate.** The six suites live in `apps/web/lib/seo-validation.test.ts` and run inside `pnpm test`. The gate passes only when they are green, along with `pnpm lint`, `pnpm typecheck`, and `pnpm build`, on this branch. The production-shaped assertions use a fixture URL of `https://www.bamdetailingllc.com`. They do not flip the branch default, do not write secrets, and do not deploy. Launch stays blocked until this gate is green.

### Phase 4 — Admin and retention

| Work                                             | Impact | Effort | Urgency | Depends on                                     | Risk                                           |
| ------------------------------------------------ | ------ | ------ | ------- | ---------------------------------------------- | ---------------------------------------------- |
| Staff edit of prices, add-ons, areas, and promos | High   | High   | Later   | Auth for Bailey’s staff                        | High. A public admin would change live prices. |
| Attribution, CAC, abandonment, repeat rate       | High   | High   | Later   | Ad costs and a stable customer id              | Medium.                                        |
| Maintenance memberships                          | Medium | High   | Blocked | Billing decision and Urable or Stripe plan ids | High. The $99 and $149 plans are not bookable. |

## Day 1 ship list

The pages, nav, schema, robots, and event scaffold in this commit. Booking order, Urable, and pixels wait.
