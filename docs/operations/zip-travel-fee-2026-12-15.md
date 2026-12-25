# ZIP travel fee

**Decision date:** December 15, 2026  
**From:** Bailey Morgerson

The checkout does not map the customer’s location. It does not geocode the service address, call a road router, or show a map.

Each ZIP’s travel tier and fee come from the audited drive distance to the center of that ZIP in `packages/db/src/service-area-zips.ts` (`townCenterDrivingMiles` when the ZIP spans more than one tier). The audited rows are not edited.

- Standard: 0–25 miles included, above 25 through 35 miles $35, above 35 through 45 miles $50, above 45 miles a custom quote.
- Priority markets 40324, 40347, 40361, 40383, 40475, 40356, and 40391 use 0–30 miles included. The other bands match the standard table. This layer does not change the stored miles or the stored preliminary fee.
- A ZIP that spans tiers and has no center distance, and any ZIP already marked for manual review, stays a quote. The customer is not turned away.
- An unlisted ZIP is a quote, not a rejection.
- The fee is set at the ZIP step, shown in the summary from then on, charged once per visit, and checked again on the server from the ZIP before the deposit.
- The service address is plain text, plus access notes and whether the customer will be there. If that address uses a different ZIP, the fee is recalculated from the new ZIP and the change is shown before payment.
- The customer-facing note is: “The travel fee is based on the ZIP.”
- `packages/booking-core/src/routing.ts` remains in the repo and is not called by checkout.

The place name on the ZIP step is the audited `community` field. The “Where we serve” list is those town and city names. No neighborhood list is included.
