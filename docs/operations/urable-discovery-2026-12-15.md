# Urable read-only API discovery — BAM Mobile Detailing

**Run:** Tuesday, Dec 15, 2026, about 10:10 AM ET · **Base URL:** `https://app.urable.com/api` (confirmed in openapi-2026-12-15.yaml, servers[0])
**Method:** 32 GET requests in about 20 seconds, spaced 0.4 s apart (limit is 2,500/min). No POST, PUT, PATCH or DELETE. No access controls bypassed. No undocumented endpoints called.
**Key handling:** the key came from the vault as $URABLE_API_KEY and was used only in request headers by a script that read it from the environment. It was never printed, logged or written to disk.
**Privacy:** raw responses were held only in a 0700 scratch folder under /tmp and deleted after analysis. This folder contains only schemas (field names and types), counts, enum values, catalog (business) data and aggregate statistics. Technicians are shown as Tech A/B/C. No customer names, contacts, addresses, coordinates, vehicles, notes or customer-linked IDs are included.

Labels: **[VERIFIED]** = observed in live API responses today · **[INFERRED]** = reasoned from the data, not confirmed · **[UNKNOWN]** = can't be determined with this key or the docs.

## 1. Security findings (read first)

1. **[VERIFIED] The key's actual scopes don't match the five scopes described.**
   - users:read is **missing**. GET /v1/users → 403 "This API key is missing the required 'users:read' scope."
   - GET /v1/customers, /v1/items, /v1/payments and /v1/orders all returned **200**, so the key also has customers:read, items:read, payments:read and orders:read, which weren't on the list. These were scope checks only: each was a single limit=1 call, the response body was discarded without being read or stored, and no fields from those resources appear in this report.
   - /v1/proposals → 403 (no proposals:read). hours:read wasn't tested because the user list was blocked.
   - **[UNKNOWN]** Whether the key also has write scopes. Testing that would take a write, which wasn't done.
   - **Recommendation:** in Urable → Settings → Developer → API Keys, check this key's scopes. If it isn't exactly the intended read-only set, revoke it and issue a new one with only jobs:read, events:read, products:read, users:read, resources:read, plus hours:read if you want it.
2. **[VERIFIED] Job records contain sensitive operational data.** This includes the service address with geocoded latitude and longitude plus a Google placeId, customerName, notes, technician clock-in GPS points (workers.*.geoPoints), hourly rate, commission rate and earnings. Even under jobs:read alone, the booking engine will receive customer PII and staff pay data. It must keep these server-side and never log them.

## 2. Auth and endpoint status

**[VERIFIED] Auth formats:** both "Authorization: Bearer <key>" and "x-api-key: <key>" are accepted. Both reached scope checking and returned 403 for the missing users scope rather than 401. With no auth header the API returns 401.
**[VERIFIED] Rate limit headers:** Ratelimit: "2500-in-1min"; r=<remaining>; t=60 and Ratelimit-Policy: "2500-in-1min"; q=2500; w=60.

| Request (GET) | Status | Result |
|---|---|---|
| /v1/users (Bearer and x-api-key) | **403** | Missing users:read scope |
| /v1/users (no auth) | 401 | Expected |
| /v1/resources?limit=100 | 200 | **0 resources** configured |
| /v1/products?type=service&limit=100 | 200 | 34 |
| /v1/products?type=product&limit=100 | 200 | 7 |
| /v1/products?limit=100 | 200 | 41 (whole catalog) |
| /v1/products/{id} ×2 | 200 | Same shape as list |
| /v1/categories?limit=100 | 200 | 12 |
| /v1/jobs?limit=100&orderBy=start (4 pages, cursor) | 200 | 305 jobs total (100+100+100+5) |
| /v1/jobs orderBy=end / modified / created (limit 20) | 200 | 20 each, all newest-first |
| /v1/jobs?status=scheduled / canceled / completed / quote | 200 | 20 / 9 / 20 / 2 |
| /v1/jobs/{id} ×2 | 200 | Same shape as list |
| /v1/jobs?orderBy=start&start=<ms> (date-filter probe) | 200 | **Ignored**: same results as no filter |
| /v1/events?limit=100&orderBy=start | 200 | 64 events total |
| /v1/events?type=time off / type=closed | **400** | FAILED_PRECONDITION: query requires an index (bug on Urable's side) |
| /v1/customers, /v1/items, /v1/payments, /v1/orders (limit=1) | **200** | Unexpected access; bodies discarded |
| /v1/proposals?limit=1 | 403 | Expected |

Full log: endpoint-status.json. Field schemas: schemas/*.schema.json.

## 3. Pagination and filtering

- **[VERIFIED]** Cursor pagination with limit (max 100) plus startAfter=<last id> works. Results always come back **newest-first** (descending) for every orderBy tested: start, end, modified, created. There's no total count; a short page means the end.
- **[VERIFIED] No date-range filter on jobs.** An undocumented start= query parameter was silently ignored. To get "jobs in the next 30 days," the engine has to page orderBy=start from the far future backward. Recurring jobs reach into **Dec 2027**, so that means walking past about 66 future jobs first. At today's volume that's 1 to 4 requests. **[INFERRED]** It will get slower as the account grows.
- **[VERIFIED]** orderBy=modified works, and modified.timestamp exists on every job (the latest was today, 8:15 AM ET). That makes incremental polling possible: page by modified until you reach the last-seen timestamp.
- **[VERIFIED]** Events support orderBy=start, but the documented type filter fails with a 400. Workaround: list all events and filter in code (only 64 events exist).
- **[VERIFIED]** All timestamps are Unix epoch **milliseconds**. Every job's location.value.timeZone is America/New_York.

## 4. Products and catalog

### 4.1 Catalog match against BAM's site [VERIFIED]

| BAM site service | Urable product name | Urable price (Car/Sedan tier) | Match |
|---|---|---|---|
| Essentials Interior $179 | Essentials Interior (Quick Refresh) | $179 | ✅ |
| Deluxe Exterior $199 | Deluxe Exterior Detail (tier label "Sedan") | $199 | ✅ |
| Essentials Detail $249 | Tier 1: Essentials Detail (Complete Clean) | $249 | ✅ |
| Deluxe Interior $249 | Deluxe Interior (Deep Clean) | $249 | ✅ |
| Deluxe Detail $319 | ⭐️Tier 2: Deluxe Detail (Deep Clean + Protection) | $319 | ✅ |
| BAM Exterior $399 | BAM! Exterior Detail | $399 | ✅ |
| BAM Detail $449 | Tier 3: BAM! Detail (Deep Clean + Machine Polish) | $449 | ✅ |
| Pet Hair add-on $50 | Pet Hair Removal (Interior Add-Ons) | $50 (one price, no duration) | ✅ |

All 8 prices match. Every size tier of the 7 main services also matches bam-service-menu-20261202.md exactly (for example, Deluxe Interior: Car $249, Compact/Midsize SUV $269, Truck $269, Large/XL Truck $299, Large/XL SUV $299, Minivan $329).

**Name differences to map:** Urable names add "Tier N:" prefixes, an emoji (⭐️) and subtitles. Deluxe Exterior's first tier is labeled "Sedan" where the others say "Car". Map by **product ID plus price sku**, never by name.

### 4.2 Vehicle-size pricing and durations [VERIFIED]

- **Vehicle-size pricing exists:** each service has a prices[] array with label (the size tier), value and regularValue in cents, an Urable sku, frequency, and **duration in milliseconds**. The spec doesn't document duration, which closes assumption A11.
- **The six tiers match the site:** Car, Compact/Midsize SUV, Truck, Large/XL Truck, Large/XL SUV, Minivan.
- **Durations set in Urable, all 7 main services (minutes):**

| Service | Car | Cmp/Mid SUV | Truck | L/XL Truck | L/XL SUV | Minivan |
|---|---|---|---|---|---|---|
| Essentials Interior | 120 | 120 | 150 | 150 | 180 | 180 |
| Deluxe Interior | 180 | 180 | 210 | 210 | 240 | 240 |
| Essentials Detail (Tier 1) | 160 | 180 | 180 | 180 | 180 | 180 |
| Deluxe Detail (Tier 2) | 180 | 180 | 180 | 180 | 180 | 180 |
| BAM! Detail (Tier 3) | 300 | 300 | 300 | 300 | 300 | 300 |
| Deluxe Exterior | 120 | 120 | 120 | 120 | 120 | 120 |
| BAM! Exterior | 180 | 180 | 180 | 180 | 180 | 180 |

- **Add-on durations:** Hot Mess! 30, It's Wrecked! 60, Shampooing 30, Stain Removal 60, Air Purification 60, Interior Dressing/UV 30, Ceramic Sealant 30, Truck Bed Cleaning 45. These have **no duration**: Pet Hair Removal, Leather Conditioning, Steam Cleaning, Trim Restoration, Tar & Bug, One-Year Ceramic, Exterior Trim. Headlight Restoration has a duration of 0.
- **Ready-made defaults:** these numbers can pre-fill docs/operations/service-duration-matrix.csv for Bailey to confirm.
- **Other catalog facts:**
  - virtualShop true/false per product.
  - addOns[] (product IDs) per service.
  - A **"Travel Fee" service at $60** (hidden).
  - Legacy hidden "BAM! Full Detail" ($450/$500/$550).
  - Maintenance plans (productType "subscription plan").
  - Gift cards (productType eGiftCard).
  - Full list in urable-catalog.json.
- **Category scheduling rules:** excludedDays (0 = Sunday; the BAM! Full Detail and maintenance categories also exclude 3 = Wednesday), bookingThreshold, and virtualShop public/hidden. **[INFERRED]** These are the Virtual Shop's booking restrictions; the engine should mirror them.

## 5. Jobs [VERIFIED unless marked]

- **Shape (305 jobs with a start time):** start, end (ms), allDay, status, type, userRefs[] (assigned users, as users/<uid> paths), location (address plus geoPoint plus placeId plus timeZone; present on 305 of 305), itemRefs[] (vehicles), invoice, customData[], notes, repeat/frequency/interval/until/repeatId (recurrence), virtualShop, paymentStatus, completedAt, canceledAt, paidAt, workedAt, created and modified ({timestamp, uid}), reminders and soldByRefs.
- **Status values seen:** completed 224, scheduled 63, canceled 9, archived 6, quote 2, in progress 1.
- **Other enums:**
  - type: field ×305.
  - paymentStatus: paid 168, unpaid 128, pending 9.
  - frequency: never 250, weekly 55. The 55 recurring jobs belong to 4 series.
- **Line items per vehicle:** invoice.items is keyed by the vehicle's item path. Each vehicle holds a list of line items with service (a full product snapshot including the selected price with label, sku, value and duration), quantity and workers, plus optional per-line start/end (only 6 of 417 lines have them).
  - Vehicles per job: 1 vehicle ×277, 2 ×27, 4 ×1.
- **Adjustments:** invoice.adjustments[] with type tax/discount/coupon/fee, a percent flag and value. Tax is 6% (on 183 jobs). There are also invoice.total, subtotal and amountPaid.
- **customData:** a list of {question: [answers]}. The only key seen is the Virtual Shop question "I understand that all appointments have a 2-HOUR ARRIVAL WINDOW." (36 jobs). **[INFERRED]** It's usable for a BAM booking reference only if written as a new question key; writes weren't tested.
- **Technician assignment:** userRefs length is 1 on 221 jobs, 2 on 3 and **0 on 81**. **All 63 currently scheduled jobs have no assigned user.** Assignment seems to happen at or after the job (completed jobs are assigned).
- **Worker clock data:** invoice.items.*[].workers.<uid> holds clock times[] (in/out pairs), clockedIn, clockedOut, geoPoints, rates and earnings. Present on 215 jobs.
- **Online-booked jobs:** 46 jobs have virtualShop true (Feb 2026 to May 2027). 44 of them show amountPaid > 0 and 12 are partly paid, which looks like Virtual Shop deposits. **[INFERRED]** Bailey already takes deposits through Urable's Virtual Shop.
- **Not present in jobs:** a resource or van field, a duration field at job level (duration lives on the line-item price), and an idempotency or external-reference field.

## 6. Events [VERIFIED]

- **Shape:** name, type, start, end (ms), allDay, userRefs[], notes, private, repeat/frequency/days/months/until, created/modified, tags, color. There's **no link to a job** (no jobRef) and no customer field in what came back.
- **Count and range:** 64 events, Mar 14 to Dec 26, 2026; 6 are in the future.
- **Types:** meeting 60, other 3, closed 1. None of type "time off" exist even though the API offers it. 20 are all-day.
- **Assignment:** **63 of 64 events have no assigned user.** Blocked time is calendar-wide, not tied to a technician.
- **[INFERRED] Event types aren't used as designed:** BAM records blocks, days off and holidays mostly as type **"meeting"**. Counting keywords in names (names themselves not saved): "off" ×7, "block" ×4, "holiday" ×2, "busy" ×1, "training" ×1, "meeting" ×6. Event length by type: median 285 min for "meeting" and up to 155 h for "other" (multi-day blocks). **The engine should treat every event as busy time for the whole business** unless Bailey adopts a naming or type convention.
- **No recurring events:** all 64 have repeat false.

## 7. Users and resources

- **[VERIFIED]** Resources: **0 configured.** There are no vans or bays in Urable to schedule against.
- **[VERIFIED]** Users: blocked (403, missing users:read). **[INFERRED from jobs]** 3 distinct users have ever been assigned to jobs: Tech A 126 jobs, Tech B 90, Tech C 10. Roles, disabled flags and working hours are **[UNKNOWN]**. **Working hours** would also need hours:read, and that endpoint returns clock-in records (time worked), not a schedule of availability.

## 8. Derived statistics (aggregate only)

Based on non-canceled, non-quote, non-all-day jobs with a start and end (n=293). Times are America/New_York.

- **Scheduled block length (end minus start):**
  - All jobs: median 180 min (25th–75th percentile 150–180).
  - Single-vehicle jobs: median 180 (n=265).
  - Two-vehicle jobs: median 150, mean 218, 75th percentile 340 (n=27). **[INFERRED]** Scheduled length doesn't reliably grow with a second vehicle.
  - One outlier was a multi-day 4-vehicle job.
- **Scheduled vs. actual clocked time** (single-vehicle completed jobs; clocked = longest worker's total of time-clock pairs, keeping only 30–600 min):

| Service | n | Clocked median (25th–75th) | Scheduled median | Urable car duration |
|---|---|---|---|---|
| Tier 1: Essentials Detail | 21 | 138 (122–165) | 180 | 160 |
| Essentials Detail (older name) | 21 | 164 (140–212) | 180 | — |
| Deluxe Interior | 19 | 150 (125–203) | 180 | 180 |
| Tier 2: Deluxe Detail | 15 | 192 (169–209) | 180 | 180 |
| Deluxe Detail (older name, ⭐) | 10 | 185 (177–238) | 195 | — |
| Deluxe Interior + Pet Hair | 7 | 173 (109–223) | 180 | 180 + ? |
| Essentials Interior | 7 | 121 (99–148) | 120 | 120 |
| Essentials Interior + Shampooing | 3 | 152 | 150 | 150 |
| Deluxe Interior + Hot Mess! | 3 | 198 | 180 | 210 |

- Bi-Weekly Maintenance Plan visits are scheduled at a flat 60 min (n=45) and took a median of 74 min clocked (n=2). BAM! Full Detail: scheduled 300 min (n=2).
- **Arrival (start) times:** 11:00 ×74, 8:00 ×68, 7:30 ×47, 15:00 ×20, then a long tail of others. **[INFERRED]** Three dominant windows: early morning (7:30–8:00), late morning (11:00) and mid-afternoon (15:00).
- **Days:** Friday 105, Monday 46, Tuesday 38, Thursday 37, Wednesday 34, Saturday 33, **Sunday 0** (matches excludedDays [0]).
- **Volume:** 131 active days, median 2 jobs per day (max 4). Per technician, median 1 job per day (max 3). Busiest months: Oct 2026 (53), Nov (41), Sep (40).
- **Gap between back-to-back jobs (same tech, same day; n=72):** median 38 min, 25th–75th percentile 0–80. There were 9 overlapping pairs (data-entry overlaps or 2-tech splits). **[INFERRED]** BAM leaves about 30–60 min of drive time between jobs, and many days are just morning plus afternoon slots.

## 9. Can availability be computed from the API?

**Partly. A first version is feasible with clear caveats.**

What works **[VERIFIED]**:
- Busy time can be built from jobs (start/end, status not canceled or quote) plus events (all types, mostly business-wide).
- Durations per service and size come from prices[].duration.
- Closed weekdays come from category excludedDays.
- Job location coordinates give the previous job's position for real drive-time checks.
- modified ordering allows polling for changes.

What blocks fully automated per-technician booking:
1. **No working hours or schedule data.** hours:read returns time-clock entries, not availability, and users can't be read with this key. Business hours and each tech's schedule must live in BAM's own config.
2. **Future jobs aren't assigned to technicians** (all 63 scheduled have 0 userRefs) and **0 resources** exist. Capacity has to be modeled as "N crews for the business," with N set by Bailey, not per tech, unless BAM starts assigning techs when booking.
3. **No date-range filter** on jobs or events, and the events type filter returns a 400. This works at today's volume by paging newest-first; Urable support should be asked about an index or filter.
4. **Events aren't typed consistently** ("meeting" covers blocks and days off) and aren't tied to techs, so every event has to be treated as a business-wide block.
5. **No idempotency or external-reference field** on jobs, and no hold or reservation primitive. Unchanged from v1.1: the slot-hold and dedupe logic stays on BAM's side.
6. **Drive time isn't stored.** It has to be derived from location geoPoints and the routing provider.

**Recommended model:** availability = BAM business hours (config) × crew count (config) − (Urable jobs + all Urable events, polled every few minutes by modified) − drive buffer (routing provider, minimum about 30 min). Use prices[].duration per vehicle-size tier, summed across vehicles and add-ons. Re-check Urable immediately before taking payment and before creating the job (as in v1.1).

## 10. Duration derivation: feasibility

**[VERIFIED] Feasible, and mostly not needed.** Urable already stores per-size durations on each price tier, and they agree with the scheduled block lengths (median 180 for most full services, 120 for Essentials Interior). The clock data (215 jobs) shows real work time: Essentials-tier details run about 40 min **under** schedule (median 138 vs 180), and Deluxe Detail runs about 10 min **over** (192 vs 180). These numbers fit as a sanity check on the duration sheet, not as raw inputs: some jobs show 0 or very long clock totals (forgotten clock-outs). Per-size breakdowns aren't reliable yet because sample sizes are too small.

## 11. Effect on open questions and assumptions

- **Resolved:**
  - A11: duration field exists (prices[].duration, ms).
  - A4: modified exists and is orderable.
  - A10 (partly): vehicle size is recorded on the line-item price.label.
  - Auth: both header formats work.
  - Timestamps are epoch ms, timezone America/New_York.
- **Confirmed gaps:** no date filter on jobs or events; no idempotency key; no job↔event link; no working-hours endpoint.
- **New questions for Urable support:**
  1. The events type filter returns 400 FAILED_PRECONDITION (missing index). Can it be fixed?
  2. Is a start/end date-range filter for jobs and events planned?
  3. Is there an API for business hours, user schedules or Virtual Shop availability?
  4. Can jobs carry an external reference for deduplication?
  5. Why does the prices[].duration field (ms) appear in responses but not in the spec? Is it stable?
- **Questions for Bailey:**
  1. Verify and fix the key scopes (section 1).
  2. Re-issue the key with users:read included.
  3. Decide the crew count and business hours.
  4. Adopt a convention for blocking time (for example, type "time off" or "closed") and for assigning techs at booking.
  5. Confirm the Urable durations as the starting duration sheet.

## 12. Files

- discovery-report.md / discovery-report.docx: this report
- endpoint-status.json: each request with status and count (IDs replaced with {id})
- schemas/{products,categories,jobs,events}.schema.json: field paths and types only
- urable-catalog.json: service and product catalog (business data)
- derived-stats.json: aggregate statistics (technicians anonymized)
