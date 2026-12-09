# Still missing or ambiguous

Updated 2026-12-08 after the redesign audit. The full shot list and the questions for Bailey are in [redesign/00-audit-and-direction.md](redesign/00-audit-and-direction.md). Sources are in [content-sources.md](content-sources.md).

Customer pages now speak as BAM. Unknown policies use a short placeholder here, not a research note on the page.

## Open

Bailey confirmed weather, deposit, balance invoice, 72-hour forfeiture, gift-card rules (no on-site sales), the service-area cities, vehicle access, unnamed military and first-responder discounts, the 24-hour satisfaction guarantee, and the community line on 2026-12-09. Face photos in `teamPortrait` and `communityPhoto` are approved.

- **Exact ZIP codes.** Still a TODO (`serviceAreaZipListTodo`). Booking soft-accepts a ZIP that is not on the working list and says we will confirm.
- **Heated extraction.** Deluxe interior copy uses that phrase. Confirm it matches the tool on the van.
- **Legal pages.** Privacy and SMS consent still need a lawyer.
- **Cyberion license.** Confirm BAM may keep the font file.
- **Named portraits.** The approved photos are not labeled as Connor, Hayden, or Bailey. Those named portraits are still not in the set.
- **License plates.** Blurred in the saved files. Do not replace those files with the originals.
- **Gift card checkout.** Rules are published. Purchase stays off.
- **Exterior Essentials and maintenance plans.** Still not bookable.

Updated after reading bamdetailingllc.com and the public Urable shop on 2026-12-08.

## Do not treat these as facts yet

- **Owner or team photo.** None found.
- **Before/after pairs.** The site has work photos. They are not labeled as a before and an after of the same vehicle.
- **Cyberion font license.** The file is the one the current site serves. Bailey should confirm BAM may keep using it before launch.
- **Product list beyond Gtechniq.** The shop names Gtechniq on Deluxe and BAM packages. Other chemical brands are not named.

## Prices

Bailey confirmed on 8 Dec 2026 that Urable is the price source of truth. The old website figures are not shown.

- **Exterior Essentials from $149** is on the exterior page only. It is not in the public shop and has no size prices, so it cannot be booked here.
- **Bi-weekly $99 and monthly $149** maintenance are on the website as “starting at” prices. The shop does not list them or a size matrix. They are shown on the maintenance page and are not in the booking form.
- Durations on the shop are one number per package, not per vehicle size.
- Deluxe Exterior’s smallest size is labeled “Sedan” while other packages say “Car.” Treated as the same size.
- Truck and compact SUV are the same price on full and interior packages, and **not** the same on Deluxe Exterior ($219 truck, $209 SUV) or BAM Exterior ($449 truck, $419 SUV).

## Policies still unpublished

- Rain day, late arrival, same-day fee, and a damage or satisfaction guarantee.
- Whether someone must stay with the vehicle. The site says you can be home or at work. It does not say the car can be left unlocked.
- Travel fee by ZIP. No ZIP list is published. The checker still uses placeholder ZIPs, including cities the current site does not name (Versailles, Winchester, Paris, Wilmore, Midway, Frankfort).
- Gift-card expiry and whether the holiday sale ($50–$450 pay-in amounts on the shop) should be sold on this site. Purchase stays off.
- Membership billing (Stripe vs Urable) is still open, so maintenance cannot be checked out.

## Offer slot

The home-page promo slot is empty on purpose (`activeOffer` is null). The 10% first-responder and veteran line, and the holiday gift-card sale, are real and are documented. They are not turned on as the hero offer.
