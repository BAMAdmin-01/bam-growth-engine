# What this site is still using as a placeholder

Nothing in this list is a BAM price, policy, or promise. The words **Price TBD** on the site mean the number was left empty on purpose.

## Prices and packages

- Every package and add-on price, for car, SUV, large SUV, and XL. The database has no price rows.
- What is included in Essentials Detail, Interior Detail, and Exterior Detail. The names match the kind of work the current site talks about. The checklists were not copied.
- Whether ceramic coating is offered, and any tiers or prices.
- Whether paint correction is offered, and any price.
- Whether fleet detailing is offered, and how those leads should be priced.
- Add-on prices for pet hair, headlight restoration, and stain and odor. There may be more add-ons. They are not listed until Bailey names them.
- Maintenance plan prices (the current site mentions a two-week plan and a monthly plan). Amounts were not copied. Both plans are inactive.
- Deposit percent, or a flat deposit. Unknown. The $1.00 charge is a test amount so Stripe can be tried. It is labeled on the screen.
- Travel fees. The column exists and is empty.
- Discounts, including any first-responder or veteran offer. The current site mentions one. The amount is not published here.
- Coupons, referral credit, and gift-card bonus rules.
- How long each service takes, by vehicle size. Until that exists, a crew can take one job per arrival window instead of packing the day by minutes.

## Schedule and service area

- Which ZIP codes BAM actually serves. The checker uses public postal codes for Lexington and the cities in the plan, all marked not confirmed. Try `40502`. `90210` is outside the list.
- Cities in the plan, each with its own page, all unconfirmed: Georgetown, Nicholasville, Richmond, Berea, Versailles, Winchester, Paris, Wilmore, Midway, Frankfort. Frankfort is only there if BAM decides to serve it.
- Neighborhood pages (Hamburg, Chevy Chase, Masterson Station, and others) are not built.
- How many vans and technicians. The database has one crew named “Placeholder crew”.
- Working days and arrival windows. The preview uses Monday–Saturday and four windows inside 8:00 AM–5:00 PM Eastern, because that is what the current public site lists. It is not confirmed for the new site.
- Blackout dates, buffers, same-day rules, and how phone-booked jobs in Urable should block a window.
- Whether a customer must be home. Not stated. The site tells people not to assume they can leave the car unlocked.

## Policies

- Cancellation, reschedule, late, rain, and same-day rules. The legal pages are drafts.
- Text-message consent wording. The booking checkbox is marked `sms-v0-unreviewed`.
- Privacy policy and terms. A lawyer has not reviewed them. Kentucky’s consumer privacy law may or may not apply; that is a legal question.
- Gift-card expiry and escheatment.
- A written guarantee. There isn’t one on this site.

## Brand, photos, and proof

- Logo source files, colors, and fonts. The preview uses a temporary pine, cream, and brass palette and the words “BAM”.
- Photos and video. The gallery is two labeled blocks, not pictures of cars.
- Permission to show reviews. No review text, star rating, or reviewer name is on the site.
- The longer founder story and community notes.
- A public email address. None is shown, because one was not confirmed. The phone `(859) 710-1320` is the number on the current public site and still needs a yes before launch.
- A street address. The structured data names Lexington, Kentucky, and does not invent a street.

## Vehicle details

- Which year, make, and model maps to which size. The booking form asks for a size only.

## Blog

- `/blog/spring-pollen-outline` and `/blog/winter-salt-outline` are headings, not articles. They are marked `noindex`.

## Not wired yet

- Bot protection (Cloudflare Turnstile or similar). There is a hidden honeypot and a simple rate limit.
- Lighthouse and axe as a failing check in CI. The targets are in ADR 0016. They should turn on when the real copy and photos exist.
- Staff screens for editing prices and the calendar.
- Online gift-card purchase and online membership checkout.
