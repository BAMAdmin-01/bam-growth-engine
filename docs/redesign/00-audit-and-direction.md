# BAM redesign: audit and direction

Date: 2026-12-08. Staging reviewed at https://bam-staging.vercel.app/ on a 390px phone width and a 1440px desktop width. Comparison sites reviewed the same day: https://www.getmintmobiledetail.com/ and https://advancedmobile-detailing.com/. Nothing on those sites was copied: not branding, assets, layouts, sentences, prices, inclusions, or durations.

This is the direction for the site BAM is becoming: a marketing and booking brand that can run more than one technician, van, territory, and market. The pages still have to be true about today. BAM is mobile-only, based in Lexington, insured, with IDA-certified technicians trained in-house, 500+ cars detailed, and 100+ five-star Google reviews.

## 1. Audit of the current staging site

### What is already working

- Real Urable prices, in cents, by vehicle size.
- Real Google review text, a single `100+` count, and a link to Google. No invented review count and no `aggregateRating` in JSON-LD.
- Trust facts Bailey confirmed: insured, IDA-certified technicians (not the company), trained in-house, 500+ cars, legal name with LLC.
- BAM Blue is the primary color. Red is the accent. Yellow is limited to dark blocks. White on `#364E9B` clears WCAG AA.
- Booking already holds a slot, refuses a double book, and uses an idempotency key. Stripe on staging is a labeled $1.00 test charge.
- URL parity with the current public site, redirects, sitemap, and noindex while `PRODUCTION` is not true.

### Hierarchy

On a phone, the first screen is a staging banner, a logo, a menu button, and the headline “Shop-clean, in your driveway.” The headline is large and blue, which is the right instinct, but it does not say “mobile detailing” or “Lexington.” A person landing from Google has to infer the offer. The price line, a review, and the deposit rule all compete with the Book button before the fold ends. The sticky Book bar helps, and it also covers the bottom of the page.

On desktop the same hero sits beside the logo, not a photograph of a van or a finished car. The logo is doing the job of photography. Sections then stack as equal-weight blocks: trust, three reviews, a photo grid, three service cards, an FAQ, and three dark steps. There is no visual climax. Everything is a rounded card or a pill, so nothing feels more important than anything else.

### Navigation

Desktop links are Services, Areas, FAQ, and About, plus the phone number and “Book in 60 seconds.” Pricing, Reviews, Gift Cards, and Service Areas as a full label are missing. FAQ does not belong in the primary nav. On mobile the menu is a second screen and the only persistent action is Book. Call is buried.

### Journey

The path is Home → a service card → a seven-step form that starts with the service, then ZIP, then vehicle size. The customer picks a service before they know the price for their vehicle. “From $249” is honest and still makes people do math. There is no year, make, or model. The how-it-works block talks about the form (“leave a way to reach you”) instead of the visit.

### Pricing presentation

Prices exist and are correct. They are presented as three “from” prices on the home page and a dense table on `/pricing`. Interior and exterior are a click away. Add-ons, including pet hair, are easy to miss. The word “package” still appears in the steps and in several answers. Comparisons do not say who a service is for in a way a first-time customer can use without already knowing detailing.

### Booking architecture

The engine is sound. The interface is a prototype: progress chips, then a long stack of choices, with staging and policy language mixed into the step. The order is service → ZIP → size → add-ons → time → contact → deposit. The target order is vehicle → service → relevant add-ons → price → address and coverage → availability by duration → contact → deposit → confirmation. Durations are one number per service, not per size, so availability cannot yet be driven by the real job length. The 25% deposit is described. The card still charges $1.00, which is correct for staging and must stay labeled.

### Copy and conversion

The voice slips into research notes on customer pages: “BAM says,” “the booking shop,” “the current website,” “this preview,” “Price TBD,” “not confirmed.” That teaches the visitor they are looking at a draft. The charity line (“a share of each detail supports local charities”) names no organization and reads as generic goodwill. The hero spends a sentence on the founder before it spends one on the customer’s day. “Book in 60 seconds” is a tactic, not the action. Banned luxury language is mostly absent, which is a strength to keep.

### Mobile vs desktop

Mobile has the sticky bar and a readable type size. Desktop has unused width and the same single column of cards. Neither width has an editorial crop, a before/after, or a crew. Focus rings are visible. Contrast on blue and on the accent red holds.

## 2. What Mint and Advanced do well, and where BAM can win

Observed only. Do not reproduce their pages.

### What they do well

- The first line names the job and the city: mobile detailing, in that city.
- A three-step story about the customer’s day, not the form.
- Prices that change when the vehicle is identified, with a manual size if the car is not listed.
- A small number of services, each with a job-to-be-done and a starting price.
- Real job photos, including before/after, techs, and vans at houses.
- Reviews tied to a named technician and a specific result.
- A direct answer on water, power, being home, rain, and the deposit.
- One primary action repeated: book.

### Where they are weak, and BAM can be better

- Both sites feel like the same product with a city swapped in. BAM can look and sound like Lexington, with its own type, blue, and photography, instead of a shared template.
- Their service menus collapse differences into “everything in the cheaper one, plus…” BAM can say what is actually different: wax versus sealant, wipe-down versus extraction, and where machine polishing starts (the BAM service, not Deluxe).
- Pet hair is easy to misunderstand. BAM can say, on the service itself, that pet hair is an add-on.
- Advanced sells a shop visit for ceramic coating. BAM is mobile-only. That is a clearer promise if the site never implies a lobby or a bay.
- Neither site has to become a multi-market brand in the page structure. BAM’s pages should already be able to add a territory without a redesign.
- Review proof on BAM is already real and recent. Present it as proof of convenience, communication, and repeat work, not as a widget.

## 3. Largest weaknesses

1. The brand is still a staging document. Customer pages explain the website instead of offering the service.
2. The homepage does not say, in one glance, what BAM does, where, and how to book.
3. Photography is four work images and a logo. There is no van, no technician, no paired before/after, no workplace arrival.
4. Pricing is correct and still hard to use. The customer cannot point at their car and see the number.
5. Navigation hides pricing, reviews, and gift cards.
6. The word “package,” the charity claim, and the founder-first hero make BAM feel smaller and less precise than it is.
7. Booking starts with the service and a ZIP, not the vehicle and a price.
8. Unknown policies (rain, balance payment, gift-card rules, exact “leave the car” instructions) are either missing or written as research notes.
9. The design system is a pile of rounded cards. It will not scale into a brand.

## 4. Creative direction

Premium and approachable. A modern local company with the finish of a national consumer brand. Confident, plain-spoken, and specific.

Build on the logo, BAM Blue `#364E9B`, accent red `#C82532` (official red `#E0313E` is not used for small text or white-on-red buttons), yellow `#FFF212` only on near-black, Cyberion for headlines, Ubuntu for everything else. Cyberion stays until a license question forces a change. It is the face people already associate with the mark.

The layout is editorial: large headlines, wide margins, a few rules, photography when it is real, and type when it is not. Buttons are one shape. Sections are full width with a clear job. Motion is a color change on hover and press, about 160ms, and it turns off when the person asks for less motion. No entrance animations, no glass, no gradients, no icon rows, no stock cars.

Red is for a short trust mark, a price, a promo that is not a discount, and an error. It is not the page.

Customers should meet BAM, not a personality cult. Bailey is the founder. Connor, Hayden, and the techs who come after them are the people who do the work. The site has to still make sense when a second van is in another city.

## 5. Homepage architecture

1. Announcement bar. Config, off by default. Seasonal and gift-card messages. Never a discount.
2. Navigation. Services, Pricing, Service Areas, About BAM, Reviews, Gift Cards. Book online is the button. Mobile keeps a slim Book and Call bar.
3. Hero. What, where, why it is convenient, why to trust it, how to book. Primary: Book online. Secondary: See pricing. One real photograph. One review line. Trust marks. No deposit policy in the hero.
4. Trust. 100+ five-star Google reviews from the single config value, insured, IDA-certified technicians trained in-house, locally owned, self-contained vans, 500+ cars detailed, and real review lines.
5. How it works. Book online. We come with everything. You get the car back and an invoice. No water or power. You generally do not need to be home if the vehicle is accessible.
6. Service selector. Year, make, and model, with a size the customer can change. Tabs for full, interior, and exterior. Each service: who it is for, what is included, what is different, price (exact once the size is known, otherwise “from”), time, and Book. The word is service.
7. Real results. Only photographs BAM owns. Paired before/after waits until a pair exists. No fake slider.
8. Why BAM. Each point is what it does for the customer.
9. Reviews. Convenience, professionalism, communication, trust, quality, repeat business, plus the Google link.
10. The people. Founder and technicians, company first. No portraits until they are real.
11. Lexington and Central Kentucky. No unnamed charity and no implied endorsement.
12. FAQ. Only real policy. Unknowns are short placeholders and are listed in `docs/content-needed.md`.
13. Close. Book, call, or text.

## 6. Design system

Tokens live in `apps/web/app/globals.css`.

| Role    | Token                 | Value     | Use                                            |
| ------- | --------------------- | --------- | ---------------------------------------------- |
| Primary | `--color-pine`        | `#364E9B` | Buttons, links, headlines, focus               |
| Hover   | `--color-pine-deep`   | `#304588` | Hover. White text 9.00:1                       |
| Active  | `--color-pine-active` | `#273870` | Press and footer. White text 11.14:1           |
| Accent  | `--color-clay`        | `#C82532` | Prices, small marks, errors. White text 5.58:1 |
| Signal  | `--color-sun`         | `#FFF212` | Numerals on `#202020` only                     |
| Ink     | `--color-ink`         | `#202020` | Body                                           |
| Page    | `--color-cream`       | `#F6F6F6` | Background                                     |
| Paper   | `--color-paper`       | `#FFFFFF` | Fields and the mobile bar                      |

Type:

- Display: Cyberion, uppercase, tight line height, about 2.6rem on a phone and 4.5rem on desktop.
- Section: Cyberion, uppercase, about 2rem.
- Body: Ubuntu, 1rem, line height about 1.6.
- Kicker: Ubuntu, 0.75rem, uppercase, tracking 0.18em, BAM Blue.
- Price: Ubuntu, semibold, accent red.

Spacing: sections `py-16` on a phone and `py-24` on desktop. Content column `max-w-5xl`. Stack related lines by 8 or 12px. Do not wrap every idea in a card.

Buttons: one primary (blue fill, white label, pill, min height 48px) and one secondary (white fill, ink text, 1px line). Links are blue and underlined when they are in a sentence. Hover and active darken the blue. Focus is a 2px blue ring, 3px outside the control.

Section pattern: kicker, headline, one sentence, then the content. One job per section. `data-section` stays on the section for the analytics layer.

Motion: background and text color only, 160ms, ease. Nothing moves on scroll. `prefers-reduced-motion: reduce` removes the transition.

## 7. Booking and marketing infrastructure

### Booking, this phase and the next

This phase keeps the working hold, the overlap rule, and idempotency. It shows the real 25% of the selected service on the deposit step and still charges the $1.00 test amount, labeled as a test charge. It accepts `service` and `size` on `/book` so the homepage selector does not make the customer start over.

Next booking phase, not in this change: reorder to vehicle, service, add-ons, price, address, availability, contact, deposit, confirmation. Availability by duration needs a duration per size, which is not in the catalog. Do not invent those minutes.

### Marketing

Attribution already stores the click with the booking. The event endpoint stays off unless `NEXT_PUBLIC_ANALYTICS_ENABLED=true`. This phase names the events the site should emit, still with the flag off: `service_interest`, `vehicle_selected`, `price_view`, `booking_started`, `booking_step`, `booking_abandoned`, `phone_click`, `text_click`, `form_submit`, `booking_completed`, `deposit_paid`. Revenue is the service total in cents, not the $1.00 test charge. No names, phones, emails, or street addresses in the payload. A shared `event_id` is the hook for later server-side Google and Meta dedupe. Consent-based abandonment follow-up is a plan only: a checkbox, the words the person agrees to, and no SMS or email sent from staging.

Channels to design for, not to turn on: Google Ads and LSA, Meta, organic social, Google Business Profile, email and SMS, referrals, gift cards, memberships, fleet, reactivation, and community partnerships. Reporting should be able to separate first booking from a returning customer, and cost from the ad click stored on the booking, so CAC is a query rather than a new product.

### SEO

Markets to earn with real pages: Lexington, Richmond, Nicholasville, Georgetown, Versailles, Winchester, Mount Sterling. Mount Sterling does not have a page yet. Versailles and Winchester have staging pages and are not confirmed as served. Do not add thin city clones. Each city page needs a reason to exist: drive time, the kind of parking, and a book path.

Service URLs that match real work stay: full, interior, exterior, pet hair, headlights, stain and odor, fleet, maintenance. Machine polishing is part of BAM Detail and BAM Exterior, not a separate unconfirmed product. Multi-year ceramic coating and mold remediation are not in the catalog. Those routes stay unpublished or say they are not offered. Staging remains noindex. Canonicals, JSON-LD, and the sitemap stay.

## 8. Shot list and questions for Bailey

### In the repo as of the photo pass

Hero, driveway van, van equipment, four before/after pairs, interior leather, and the white sedan are in `apps/web/public/images`. The polo portrait and the community booth are on staging and are one config entry each (`teamPortrait`, `communityPhoto`) until Bailey consents to the faces. Plates that were readable were blurred in the saved files.

Still to shoot:

### Shoot these. Do not substitute stock.

1. Hero, horizontal: a branded van parked at a Lexington house or workplace, technician visible, late-day light. No dealership backdrop.
2. Hero alternate, vertical crop of the same arrival for the phone.
3. Technician, waist up, in BAM shirt, next to an open van. One frame each for Connor, Hayden, and any other tech who will be on the site. First name and permission in writing.
4. Bailey, one portrait as founder, and one wider frame with the crew so the page is not only the founder.
5. Before and after of the same vehicle, same angle, interior seats. At least two cars: one everyday, one nicer.
6. Before and after, exterior, same angle, including wheels.
7. Hands working: extraction on a seat, wash on paint, machine polish only on a job that is actually the BAM service.
8. Van interior or open rear doors showing water and power on board.
9. A driveway and a workplace or apartment lot, so both “home” and “work” are real.
10. Pet hair, only if the customer agreed to the photo, before and after the add-on.
11. Gift card or invoice screen, only if it is the real artifact. Not a mockup presented as a product.

### Ask Bailey. Do not guess on the site.

1. Rain: do you move the visit, and is there a fee?
2. Balance after the 25% deposit: card on site, card in a text invoice, cash, or more than one?
3. Gift cards: amounts, bonus rules, expiry, and whether this site should sell them.
4. “You do not need to be home”: unlocked car, keys with a person, apartment gate codes, and what the tech does if the car is not accessible.
5. Late arrival: is there a fee, and after how many minutes?
6. Same-day: offered, and is there a fee?
7. Travel fee outside the usual area, and which ZIPs are actually served. Mount Sterling, Versailles, Winchester, Paris, Wilmore, Midway, and Frankfort are not confirmed.
8. Durations by vehicle size, not one number per service.
9. Is heated extraction the right name for what Deluxe interior work includes, on both Deluxe Interior and the interior half of Deluxe Full?
10. Exterior Essentials at $149 and the $99 / $149 maintenance plans: keep them off booking until they exist in Urable?
11. First responders and veterans, 10% off: still the offer, and how does someone prove it?
12. Charity or community partners: names and written permission, or leave the section as place only.
13. Cyberion: does BAM have the right to keep using the file?
14. Any guarantee. None is advertised until you write one.

## Phase plan

**This phase.** Direction doc. Homepage in the structure above. Navigation, announcement bar (off), service selector with NHTSA model list and a size override, customer-voice policy and FAQ, inclusion corrections, “service” on customer pages, deposit step shows 25% and still charges $1.00 in test mode.

**Next.** Reorder booking. Duration-aware availability once Bailey sends times. Paired before/after when the photos exist. City pages that are actually served. Gift cards only after the rules exist. Admin for the catalog. Analytics flag stays off until the event list is wired and checked for PII.
