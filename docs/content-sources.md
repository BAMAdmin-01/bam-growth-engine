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

Buttons on that site use `--color_2` (red) or `--color_4` (blue) with white text. White on `#E0313E` is about 4.49:1, just under WCAG AA for normal text. Staging buttons use `#C82532` (about 5.6:1 with white). `#E0313E` is still used for large headlines. `#FFF212` is only used on the near-black blocks, where it clears AA. `#364E9B` on white is about 7.7:1.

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
- The words “insured” and “LLC” are not on the pages that were read. No owner portrait was found.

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

Ceramic sealant $40. Hot mess $35. It's wrecked $75. Pet hair $50. Shampooing $65. Headlight restoration (two headlights) $99. Stain removal $99. Interior air purification $99. Leather conditioning $50. Interior dressing and UV protectant $35. Truck bed cleaning $75.

### Deposit text on the shop

25% non-refundable deposit, applied to the service total. Cancel or reschedule with less than 72 hours’ notice and the deposit is forfeited. Staging still charges **$1.00** so Stripe stays in test mode.

Inclusions in the booking flow are the bullet lists on that shop (Essentials includes wax; Deluxe and BAM include Gtechniq 6-month ceramic sealant). The sentences around them were written for this site. Advanced Mobile Detailing was not copied.

## Prices that are on the current website and not in the shop

- Exterior Essentials “starting at $149” on https://www.bamdetailingllc.com/exterior-detailing — no size list in the shop.
- Bi-weekly maintenance “starting at $99” and monthly “starting at $149” on https://www.bamdetailingllc.com/maintenance-detailing — not a category in the shop.
- The website’s full Deluxe Detail says “starting at $349.” The shop’s car price for Deluxe Detail is $319.
- The website’s Deluxe Interior says “starting at $279.” The shop’s car price is $249.
- The interior page lists stain removal and air purification at $100. The shop lists both at $99.

The booking form uses the shop prices. The website-only packages are described on their pages and are not bookable here.
