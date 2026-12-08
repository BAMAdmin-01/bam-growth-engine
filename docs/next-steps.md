# What Bailey needs to do next

The foundation is in the repo: the staging site, the database shape, and a booking flow that can be tried with a $1.00 test deposit. Nothing here has been pointed at the live website, Urable, GoHighLevel, QuickBooks, or live Stripe.

The raw research captures mentioned in the Phase 0 report (`../research/`) were not in the files used to start this repo.

Do these in order. The ones at the top block the ones below them.

## Before any money moves for real

1. **D1 — How money hits QuickBooks today (partly answered).** Bailey confirmed on 2026-12-07 that Stripe and Urable, not Square, are what connect to QuickBooks. Still needed before ADR 0004 is locked and before anyone changes a connector:
   - The name of the Stripe–QuickBooks app, and which QuickBooks objects it creates (sales receipt, payment, journal entry, deposit).
   - Which objects Urable’s sync creates, and when (job booked, job done, payment taken).
   - Who reconciles today.
   - How a deposit should show up versus the money recognized when the job is done.
   - Gift-card sales should be a liability until the card is used, not detailing income. Confirm the bookkeeper agrees.
2. **D6 — Stripe access.** Test keys can go on the Vercel staging project using the steps in the README. Still needed later: the account owner, a restricted key, Apple Pay domain verification, and the name of the current Stripe–QuickBooks connector. Live keys stay out of this project.
3. **D6b — Square.** Do not close it. Confirm whether it is unused, in-person only, or still tied to gift cards, readers, or QuickBooks.
4. **D12 — Membership billing.** Still open. Stripe Billing is the likely choice. Urable recurring billing (Enterprise) is the other. The maintenance page does not check anyone out.
5. **D13 — Gift cards.** ADR 0017 (a BAM-owned ledger) is built as tables and rules, not as a store. Confirm the bonus rules and whether old Square cards must be honored for a while.

## Before the booking page can show real numbers

6. **D3 — Price and policy sheet.** Packages by vehicle size, add-ons, how long each job takes, whether coating and paint correction exist, deposit rules, cancellation, late, rain, same-day, travel fees, and any discount for first responders or veterans. Until this arrives, the site keeps saying Price TBD. See [content-needed.md](content-needed.md).
7. **D4 — Service area and capacity.** The real ZIP list or radius, number of vans, hours, arrival windows, max jobs per day, buffers, and same-day rules. The preview windows and ZIP codes are labeled as placeholders.

## Before launch, not before the staging preview

8. **D2 — Urable.** Plan tier, an admin who can create a scoped API key (Settings → Developer → API Keys), whether a test account exists, how phone jobs are entered, whether Urable already charges cards and through which processor, and whether Urable can attach a Stripe payment the website already collected. Writes stay off. The public API has no webhooks and no idempotency keys, so BAM dedupes on its side. This version does not call Urable at all.
9. **D7 — GoHighLevel.** Plan, sub-account, permission to create a private integration token (contacts, opportunities, calendars read, conversations), existing pipelines, and A2P 10DLC status. Messaging stays off.
10. **D5 — The current website and search.** Domain registrar, Cloudflare DNS for the `book` subdomain, the Duda / Detailers Roadmap contract, Google Search Console, GA4, and Google Business Profile. Export top pages, queries, and backlinks before any cutover. Do not change DNS yet.
11. **D8 — Ads.** Google Ads and Meta Business ownership (the current site’s pixel id in the Phase 0 report is `1488619209703808`), existing conversion actions, and whether calls should use a tracking number. Uploads stay off.
12. **D9 — Brand.** Logo files, colors, fonts, the photo library, and written permission for any review that will be shown.
13. **D10 — Legal.** Privacy, terms, SMS consent, cancellation, gift-card expiry, and a look at Kentucky’s consumer privacy law. The pages in the repo are drafts.
14. **D11 — Accounts in BAM’s name.** GitHub org, Vercel team, and Supabase org, with billing in BAM’s name. The README walks through a personal Vercel import and a staging Supabase project as the first step.

## Already decided, so it is not on this list

- The website’s card processor is Stripe (ADR 0003, 2026-12-07). Not Square.
- The site does not write to QuickBooks in this version (ADR 0004). Do not change the live connectors until D1 is finished and the bookkeeper signs off.
- Card numbers stay in Stripe. BAM stores cents and a payment id.

## After the blanks above are filled

- Turn the Lighthouse and accessibility checks into a failing CI job (ADR 0016).
- Build the staff screens for the price list and the calendar.
- Add the real Urable and GoHighLevel callers behind the flags, still off in staging.
- Sell gift cards and memberships only after D12, D13, and D10.
- Cut over DNS only after staging is signed off, the redirect list is tested against a fresh crawl, and Search Console is being watched. Keep the Urable virtual shop as a fallback for 60 days, as the Phase 0 plan says.
