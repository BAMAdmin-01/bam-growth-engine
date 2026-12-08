# ADR 0018: Foundation implementation choices for the first staging build

- Status: Accepted for the foundation (staging only)
- Date: 2026-12-08
- Deciders: lead architect (foundation build). Bailey still needs to sign off on ADRs 0001–0002 and 0004–0017.
- Related: ADR 0007 (amended), the Phase 0 architecture, and the foundation brief

## Context

The first pull request builds a staging site and the booking skeleton before BAM's prices, service-area ZIPs, brand assets, and live accounts are in hand. A few Phase 0 details cannot be implemented honestly yet, and Next.js 16 changed one framework convention. This record lists those choices so they are not silent.

## Decision

1. **Booking step order.** The foundation flow is service → vehicle size → add-ons → ZIP check → arrival window (with a 10-minute hold) → contact → deposit. Phase 0 section 3.4 starts with ZIP. ZIP is still a hard gate: the server will not create a hold for a ZIP that is not on the service-area list. The order can change later without a schema change. Zip-first remains available once Bailey confirms the area (D4).

2. **Vehicle size only.** The form asks for a size class (car, SUV, large SUV, XL). Year, make, and model wait until there is a real size map (D3). The `vehicles` table already has those columns.

3. **One job per arrival window.** Durations are unknown, so the scheduler does not invent minute-by-minute packing. Each crew can hold one reservation per placeholder arrival window. The database exclusion constraint still rejects overlaps. When real durations arrive, packing can get tighter without dropping the constraint.

4. **Prices stay empty.** Package prices seen on the current public site were not copied. Every `amount_cents` is null and the UI says "Price TBD". A $1.00 PaymentIntent is used only when `BOOKING_ALLOW_PLACEHOLDER_CHECKOUT` is on and `PRODUCTION` is not `true`, and the screen says that $1.00 is not BAM's price. Production forces the flag off. Live Stripe keys (`sk_live_`, `rk_live_`, `pk_live_`) are refused in this build.

5. **Two stores, one set of rules.** With no database configured, the app uses an in-memory store so local development and CI work. With `DATABASE_URL` (local only) or Supabase server keys, the app calls SQL functions. Idempotency, the overlap rule, and webhook dedupe are implemented in both and covered by tests. The in-memory store is not for production.

6. **Outbound HTTP is stubbed.** Urable, GoHighLevel, QuickBooks, Google Ads, Meta CAPI, and GA4 Measurement Protocol do not make network calls in this build. Flags default off. Confirming a booking writes outbox rows. The worker marks them skipped while the flag is off. No code path calls bamdetailingllc.com, Urable, GoHighLevel, or QuickBooks.

7. **Gift cards are schema plus pure functions.** The ledger tables and a redeem function exist (ADR 0017). The site does not sell a card or show a balance someone could mistake for a real one.

8. **QuickBooks is untouched.** The website does not write to QuickBooks (ADR 0004).

9. **Browser traffic does not use the Supabase anon key.** Marketing and booking calls go to our own server routes. The service role stays on the server. A `record_session` function exists for a later direct client, and anon is insert-only there. PII tables have no anon policies.

10. **Next.js 16 uses `proxy.ts`.** The framework renamed `middleware.ts` to `proxy.ts`. The proxy sets `X-Robots-Tag: noindex, nofollow` unless `PRODUCTION=true`, and it applies the host redirects from ADR 0015.

11. **Performance and accessibility gates are not blocking CI yet.** ADR 0016 budgets stand (mobile LCP under 2.5 s, INP under 200 ms, CLS under 0.1, WCAG 2.2 AA). This foundation does not fail the build on Lighthouse or axe, because the pages are still placeholders and a gate would freeze the wrong baseline. Pages are server-rendered, mobile-first, and built with labeled controls. The gate should turn on when real copy and photos land.

12. **Admin is a stub.** Catalog editing waits on the price sheet (D3). `/admin` is noindex and does not edit data.

13. **Ceramic coating, paint correction, and fleet pages exist but are not in checkout.** Phase 0 marks them as "only if BAM offers it" (D3). The pages say that plainly. They are not bookable packages.

14. **Neighborhood pages are not built.** Phase 7 (Hamburg, Chevy Chase, and the rest) waits.

15. **Turnstile is not wired.** There is a honeypot and a simple in-memory rate limit. A real bot check needs keys from Bailey.

16. **BAM Blue is the primary color.** On 2026-12-08 Bailey set `#364E9B` as the primary brand color for buttons, links, booking progress, focus rings, and header accents. Hover is `#304588` and active is `#273870`. Both keep white text above WCAG AA. Red `#E0313E` is the accent, rendered as `#C82532` wherever it is text or a fill. Yellow stays on near-black blocks. The logo file is unchanged.

17. **Urable is the price source of truth.** On 2026-12-08 Bailey confirmed the public Urable shop prices are correct. The older website figures (Deluxe from $349, Deluxe Interior from $279, stain removal and air purification at $100) are not shown. Exterior Essentials and the maintenance plans stay off the booking form because they have no size matrix in Urable.

18. **Menu prices and vehicle sizes follow the public Urable shop (2026-12-08).** The placeholder four sizes are replaced by Car, Compact/Midsize SUV, Truck, Large/XL SUV, Large/XL Truck, and Minivan. Staging still charges a $1.00 test deposit. The 25% deposit is shown as BAM’s rule and is not the amount Stripe is asked for.

19. **Hosted database URLs are not opened from `DATABASE_URL`.** That variable is used only when the host is `localhost` or `127.0.0.1`. Staging Postgres is reached with `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. A pasted production connection string does not get used.

## Rationale / consequences

These choices keep the staging site runnable and honest while D1–D13 are open. Nothing here authorizes a production deploy, a DNS change, or a live charge. When a decision above is reversed, update this ADR or the one it points to.
