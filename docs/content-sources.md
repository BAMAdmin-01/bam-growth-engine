# Where the staging copy, prices, and pictures came from

Captured 2026-12-08 from public pages only. Nothing on the live site was changed.

## Colors

From the CSS variables on https://www.bamdetailingllc.com/ (`--color_1` through `--color_7`):

| Token on the current site | Value                   | Hex       |
| ------------------------- | ----------------------- | --------- |
| `--color_1`               | `rgba(0,0,0,1)`         | `#000000` |
| `--color_2`               | `rgba(224, 49, 62, 1)`  | `#E0313E` |
| `--color_3`               | `rgba(78, 78, 78, 1)`   | `#4E4E4E` |
| `--color_4`               | `rgba(54, 78, 155, 1)`  | `#364E9B` |
| `--color_5`               | `rgba(255, 242, 18, 1)` | `#FFF212` |
| `--color_6`               | `rgba(255,255,255,1)`   | `#FFFFFF` |
| `--color_7`               | `rgba(32, 32, 32, 1)`   | `#202020` |

Buttons on the current public site use `--color_2` (red) or `--color_4` (blue) with white text. White on `#E0313E` is 4.49:1, just under WCAG AA for normal text.

On 8 Dec 2026 Bailey made BAM Blue `#364E9B` the primary brand color. Staging uses it for headlines, primary buttons and other CTAs, links, the sticky Book bar, booking progress, focus rings, and the header edge. White on `#364E9B` is 7.72:1. Hover `#304588` is 9.00:1 with white. Active and the footer `#273870` is 11.14:1 with white. White at 70% opacity on that footer is 6.33:1. Blue text on the cream page (`#F6F6F6`) is 7.14:1.

Red is the accent, used for badges, sale or promo highlights, prices, and alerts. Official red stays `#E0313E`. Text and fills use `#C82532` (5.58:1 with white, 5.16:1 on cream) because `#E0313E` does not clear AA for small text. Yellow `#FFF212` is only on the near-black step cards, where it is 13.94:1 against `#202020`. The logo, favicon, and any Open Graph image are the real logo artwork. They were not recolored. The browser `theme-color` is `#364E9B`.

## Fonts

- Headlines: Cyberion Regular, file `https://irp.cdn-website.com/2c97a8bb/fonts/Cyberion-Regular-a5b7_400.ttf` (saved in `apps/web/fonts`).
- Body: Ubuntu, loaded from Google Fonts the same way the current site requests it (`https://irp.cdn-website.com/fonts/s/ubuntu/...`).
- The current site also loads Quicksand, Roboto, and Montserrat. Staging uses Ubuntu plus Cyberion so the page does not pull four families.

## Business facts on https://www.bamdetailingllc.com/

- Phone `(859) 710-1320`, also in the page’s JSON-LD.
- Email `info@bamdetailingllc.com`.
- Hours: Monday–Saturday 8:00 AM–5:00 PM, Sunday closed.
- Founded in 2025 by Bailey Morgerson. A portion of each detail supports local charities. No car-count is published.
- Serves Lexington and names Richmond, Berea, Nicholasville, and Georgetown. No ZIP list.
- Brings its own water and power.
- First responders and military veterans: 10% off any package.
- Holiday gift-card sale: “up to $100 in bonus value,” with the shop link below.
- Facebook `https://facebook.com/profile.php?id=61578574164886`.
- Instagram `https://instagram.com/bammobiledetail/`.
- The reviews page (`/reviews`) has the heading “See Our Work In Action” and no written reviews, no star rating, and no reviewer names.
- No owner portrait was found.

Bailey confirmed these facts on 8 Dec 2026. They were not printed on the pages above:

- BAM Mobile Detailing LLC is insured. “LLC” may be shown.
- Technicians are IDA-certified (International Detailing Association) and trained in-house. The company itself is not described as IDA-certified. No IDA logo is used.
- 500+ cars detailed.

## Pictures

Saved from `https://irp.cdn-website.com/2c97a8bb/...` and converted to WebP. Stock files named shutterstock or pexels were not saved.

| File                               | Source                                                  |
| ---------------------------------- | ------------------------------------------------------- |
| `public/brand/logo.webp`           | `.../dms3rep/multi/LOGO-NO-NUMBER.png`                  |
| `public/brand/logo-mark.webp`      | same logo, smaller                                      |
| `app/icon.png`                     | `.../BAM+Mobile+Detailing+FAV.png`                      |
| `app/favicon.ico`                  | `.../site_favicon_16_1784815367737.ico`                 |
| `public/work/work-misc-1.webp`     | `.../IMG_8284+MISC.jpeg`                                |
| `public/work/work-misc-2.webp`     | `.../IMG_8286+MISC.jpeg`                                |
| `public/work/work-interior-1.webp` | `.../IMG_8280+INTERIOR.jpeg`                            |
| `public/work/work-interior-2.webp` | `.../21E7CA80-0D9F-4E8B-9FEA-E175DD8D1E25-INTERIOR.png` |
| `public/work/work-interior-3.webp` | `.../691B3AEB-EB18-42A6-B6FB-0EA2A0A4DDF6-INTERIOR.png` |
| `public/work/work-full-1.webp`     | `.../full-detailing+%284%29.jpeg`                       |
| `public/work/work-full-2.webp`     | `.../full-detailing+%285%29.jpeg`                       |

No labeled before-and-after pair was on the site.

## Prices

Booking link on the homepage: `https://app.urable.com/virtual-shop/olVdEEwfde1Mfb4ymXNW` (also `book.bamdetailingllc.com`, which redirects there). The shop is public. No login was required. Sizes and prices below are what that page showed on 2026-12-08. Amounts in the database are cents.

### Interior and exterior packages

| Package           | Car  | Compact/Midsize SUV | Truck | Large/XL SUV | Large/XL Truck | Minivan | Time        |
| ----------------- | ---- | ------------------- | ----- | ------------ | -------------- | ------- | ----------- |
| Essentials Detail | $249 | $269                | $269  | $289         | $289           | $299    | 2 hr 40 min |
| Deluxe Detail     | $319 | $339                | $339  | $359         | $359           | $379    | 3 hr        |
| BAM Detail        | $449 | $499                | $499  | $549         | $549           | $599    | 5 hr        |

Deluxe Exterior calls the car tier “Sedan” at the same $199.

### Interior only

| Package             | Car  | Compact/Midsize SUV | Truck | Large/XL SUV | Large/XL Truck | Minivan | Time |
| ------------------- | ---- | ------------------- | ----- | ------------ | -------------- | ------- | ---- |
| Essentials Interior | $179 | $199                | $199  | $229         | $229           | $249    | 2 hr |
| Deluxe Interior     | $249 | $269                | $269  | $299         | $299           | $329    | 3 hr |

### Exterior only

| Package         | Car / sedan | Compact/Midsize SUV | Truck | Large/XL SUV | Large/XL Truck | Minivan | Time |
| --------------- | ----------- | ------------------- | ----- | ------------ | -------------- | ------- | ---- |
| Deluxe Exterior | $199        | $209                | $219  | $229         | $229           | $239    | 2 hr |
| BAM Exterior    | $399        | $419                | $449  | $479         | $479           | $479    | 3 hr |

### Add-ons (one price, not by size)

Ceramic sealant $40, offered only with Essentials Detail. Hot Mess! $40 (Bailey, 2026-12-15; the shop capture was $35). It's Wrecked! is not offered. Pet hair $50. Shampooing $65. Headlight restoration (two headlights) $99. Stain removal $99. Interior air purification $99. Leather conditioning $50. Interior dressing and UV protectant $35. Truck bed cleaning $75.

### Deposit text on the shop

25% non-refundable deposit, applied to the service total. Cancel or reschedule with less than 72 hours’ notice and the deposit is forfeited. Staging still charges **$1.00** so Stripe stays in test mode.

Inclusions in the booking flow are the bullet lists on that shop (Essentials includes wax; Deluxe and BAM include Gtechniq 6-month ceramic sealant). The sentences around them were written for this site. Advanced Mobile Detailing was not copied.

## Price source of truth

On 8 Dec 2026 Bailey confirmed that the Urable shop prices are correct and Urable is the price source of truth. The older website figures are not shown anywhere: Deluxe is not “from $349,” Deluxe Interior is not “from $279,” and stain removal and air purification are $99, not $100.

## Prices that are on the current website and not in the shop

- Exterior Essentials “starting at $149” on https://www.bamdetailingllc.com/exterior-detailing — no size list in the shop. Not bookable.
- Bi-weekly maintenance “starting at $99” and monthly “starting at $149” on https://www.bamdetailingllc.com/maintenance-detailing — not a category in the shop. Shown on the maintenance page only. Not bookable.

## Policies Bailey confirmed on 2026-12-09

Weather, the 25% deposit, electronic balance invoice, 72-hour forfeiture, gift cards that never expire (no sales on this site), the named service-area cities, vehicle access, military and first-responder discounts with no published amount, the 24-hour satisfaction guarantee, and the community line (locally owned, living-wage jobs, no named partners). Exact ZIP codes are still not final. The polo portrait and the community booth photo are approved for the site.

## Google reviews

Pulled 8 Dec 2026 from the public Elfsight Google Reviews widget on https://www.bamdetailingllc.com/reviews. Place ID `ChIJB56UkpZFiKoR8GWke6RgKPE`. Average shown there is 5.0. Link: https://search.google.com/local/reviews?placeid=ChIJB56UkpZFiKoR8GWke6RgKPE

The widget also showed 112 reviews, and 107 had been seen earlier. Bailey said on 8 Dec 2026 that Google deleted some of those reviews, so 112 includes reviews that are no longer live. The site shows a floor of `100+` from the single value `googleReviewCountLabel` in `packages/db/src/reviews.ts`. Public lines are “5.0 · 100+ 5-star Google reviews” and “100+ 5-star Google reviews.” The stored review texts stay as pulled. The homepage carousel uses the seven reviews in `homepageReviews`, with first name and last initial only and no dates. JSON-LD still has no aggregateRating: the count is a floor, not an exact total, and Google ignores self-hosted review markup on LocalBusiness.

Author names and wording are stored as given. Short quotes on the home page, service pages, and booking steps are exact sentences from those reviews. The reviews page lists the longer set.
