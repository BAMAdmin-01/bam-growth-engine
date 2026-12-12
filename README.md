# BAM Growth Engine

This is the new website and booking system for **BAM Mobile Detailing LLC**, a mobile detailing company in Lexington, Kentucky.

It is a **staging preview**. It is not the live site. The live site is still [bamdetailingllc.com](https://bamdetailingllc.com), and this project does not change it. Do not point the real domain here, and do not turn on live payments.

If you are new to this kind of project, read this page from the top. You do not need to understand the code to get a private preview online.

## What you can click around and see

- A home page, service pages, city pages, FAQ, and the other addresses from the plan in `docs/phase0-audit-architecture.md`.
- A booking flow on your phone: pick a service, a vehicle size, optional add-ons, check a ZIP, hold a time window, leave contact details, and place a **$1.00 test deposit**.
- That $1.00 is **not** BAM’s price. Service prices on the site are the Urable prices. The deposit shown is 25% of the service. Staging still charges $1.00.

The nine addresses that are on the current site stay the same (`/`, `/car-detailing`, `/interior-detailing`, `/exterior-detailing`, `/maintenance-detailing`, `/reviews`, `/contact-us`, `/privacy-policy`, `/terms-of-service`). `book.bamdetailingllc.com` is set to send people to `/book` later. That DNS change is **not** made by this repo.

## What is real, and what is still blank

Real and safe to try:

- The pages and the booking steps.
- A short hold on a time window (10 minutes).
- The rule that two people cannot take the same window.
- A repeated click does not create a second booking or a second charge.
- Stripe **test mode**, if you add test keys. With no keys, the last step is a pretend button. No card number is stored here.

Not real yet:

- Prices, durations, the deposit percent, cancellation rules, and travel fees.
- The service-area ZIP list. The checker uses public city ZIP codes so you can try it (for example `40502`). Bailey has not confirmed them.
- Photos, logo files, colors, and reviews. Nothing on the reviews page is a customer quote.
- Urable, GoHighLevel, QuickBooks, Google, and Meta. Those switches are **off**. The site does not call them.

A full list of blanks is in [docs/content-needed.md](docs/content-needed.md). What Bailey still needs to decide or hand over is in [docs/next-steps.md](docs/next-steps.md). The architecture notes are in [docs/adr](docs/adr/README.md).

## Run it on your own computer

You need [Node.js 22](https://nodejs.org/) (the version in `.nvmrc`).

1. Install pnpm if you do not have it:

   ```bash
   corepack enable
   corepack prepare pnpm@10.33.4 --activate
   ```

2. In this folder:

   ```bash
   pnpm install
   cp .env.example .env.local
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000).

Leave the keys in `.env.local` blank. The site still runs. Booking ends with the pretend $1.00 button.

To check the project the way the automated checks do:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

### Optional: a database on your computer

You do not need this to click through the site. Bookings then live in memory and disappear when the server stops.

If you want them saved locally, install Docker and the [Supabase CLI](https://supabase.com/docs/guides/cli), then from this folder run `supabase start` and put the local database URL in `.env.local` as `DATABASE_URL`. The app only uses that URL when the host is `localhost`. Then:

```bash
pnpm db:migrate
```

That command refuses to touch a database that is not on your computer.

Or, without Supabase, any local Postgres works if you set `DATABASE_URL` to it and run `pnpm db:migrate`. The SQL files are in `supabase/migrations` and run in filename order.

## Put a private preview on Vercel

Do this in Bailey’s Vercel account when he is ready. This creates a `*.vercel.app` link. **Do not add the domain bamdetailingllc.com.**

1. Create a [GitHub](https://github.com) account for BAM if you do not have one, and make sure this repo is in it.
2. Create a [Vercel](https://vercel.com) account and sign in with GitHub.
3. Click **Add New… → Project** and import this repository.
4. Set **Root Directory** to `apps/web`. Vercel should detect Next.js. If it asks to include source files outside that folder, say yes. The shared code lives next to `apps/web`, not inside it.
5. Leave **Production Branch** as `main` for now, but treat every deploy as staging. Do not attach the live domain.
6. Open **Environment Variables** before the first deploy. Add the names from `.env.example`:
   - `PRODUCTION` = `false`
   - `NEXT_PUBLIC_ENVIRONMENT` = `staging`
   - `NEXT_PUBLIC_SITE_URL` = the Vercel URL you are about to get, such as `https://bam-growth-engine.vercel.app`. Use the preview URL, **not** `https://www.bamdetailingllc.com`.
   - `BOOKING_TOKEN_SECRET` = a long random string you make up (at least 32 characters). This is not a Stripe key.
   - `BOOKING_ALLOW_PLACEHOLDER_CHECKOUT` = `true`
   - Leave `URABLE_WRITE_ENABLED`, `GHL_WRITE_ENABLED`, `QBO_WRITE_ENABLED`, `GOOGLE_ADS_UPLOAD_ENABLED`, `META_CAPI_ENABLED`, and `GA4_MP_ENABLED` as `false`.
7. Deploy. Open the `*.vercel.app` link. You should see a green bar that says it is a staging preview. View the page source and look for `noindex`.

Vercel gives you a new preview link for each pull request as well. Those are also staging. Leave `PRODUCTION` false on all of them.

## Create a Supabase project for staging

Do this when you want bookings to stick around after a refresh. Use a **new** project. Do not reuse a production database.

1. Create a [Supabase](https://supabase.com) account in BAM’s name.
2. Click **New project**. Name it something like `bam-staging`. Pick a strong database password and store it in a password manager. You do not paste that password into the website.
3. Wait until the project is ready. Open **SQL Editor**.
4. Run the four files in `supabase/migrations` **in this order**, each one completely, top to bottom:
   1. `20261208120000_init.sql`
   2. `20261208120100_functions.sql`
   3. `20261208120200_rls.sql`
   4. `20261208120300_seed.sql`
5. In Supabase, open **Project Settings → API**. Copy:
   - Project URL → Vercel `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public key → Vercel `NEXT_PUBLIC_SUPABASE_ANON_KEY` (the browser does not use it in this version; keep it server-side anyway)
   - `service_role` secret → Vercel `SUPABASE_SERVICE_ROLE_KEY`
6. Mark the service role as **Sensitive** in Vercel. Never put it in a variable whose name starts with `NEXT_PUBLIC_`.
7. Redeploy the Vercel project (Deployments → the latest one → Redeploy) so it sees the new variables.

The service role can read every table. It must stay on the server. The site’s pages call our own `/api` routes. They do not talk to Supabase from the visitor’s phone.

## Get Stripe test keys

Stripe has a **Test mode** switch. Use that. Live keys are refused.

1. Sign in at [dashboard.stripe.com](https://dashboard.stripe.com).
2. Turn **Test mode** on (the switch is usually in the top right).
3. Open **Developers → API keys**.
4. Copy the publishable key (it starts with `pk_test_`) into Vercel as `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
5. Copy the secret key (it starts with `sk_test_`) into Vercel as `STRIPE_SECRET_KEY`. A restricted key that starts with `rk_test_` is fine too if it can create customers and payment intents. Mark it Sensitive.
6. Open **Developers → Webhooks → Add endpoint**.
   - Endpoint URL: `https://YOUR-VERCEL-URL/api/webhooks/stripe`
   - Events: `payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`
7. Open the new endpoint and copy the signing secret (it starts with `whsec_`) into `STRIPE_WEBHOOK_SECRET`.
8. Redeploy.

On the deposit step you can use Stripe’s test card `4242 4242 4242 4242`, any future expiry, any CVC, and any ZIP. That card does not charge a real account. Apple Pay and Google Pay show up when Stripe’s test mode and the browser allow them. They are not required for the first try.

If the Stripe variables are empty, the deposit step shows a button instead of a card form. That path is there so the preview works before the Stripe account is connected.

## Safety rules

- Do not set `PRODUCTION` to `true` until the real launch. While it is false, every page asks Google not to index it (`noindex`, an `X-Robots-Tag` header, and a `robots.txt` that disallows everything).
- Do not put live Stripe keys in Vercel for this project.
- Do not set the Urable, GoHighLevel, or QuickBooks flags to `true`. Even if you do, this version still does not call those services.
- Do not change DNS, Cloudflare, Duda, or the current website.
- Do not paste customer lists, card numbers, or the Supabase service role into chat, GitHub issues, or screenshots.

## Where the code lives

| Folder                  | What it is                                                                    |
| ----------------------- | ----------------------------------------------------------------------------- |
| `apps/web`              | The website (Next.js).                                                        |
| `packages/booking-core` | Pricing, holds, and the “don’t double book” rules. Tested without a database. |
| `packages/db`           | The placeholder menu and the database client.                                 |
| `packages/integrations` | Stripe test mode, and stubs for Urable, messaging, and ads.                   |
| `packages/ui`           | Shared buttons.                                                               |
| `supabase/migrations`   | The database tables, rules, and placeholder seed.                             |
| `docs`                  | The Phase 0 plan, decisions, and the lists for Bailey.                        |

Money is stored as whole cents. Times are stored in UTC and shown in Eastern time.

## Tests that matter

`pnpm test` checks:

- Two holds cannot cover the same window, in memory and in Postgres.
- Sending the same booking twice returns the first booking.
- Sending the same deposit twice returns the first PaymentIntent.
- A repeated Stripe event does not create a second payment or a second outbound job.
- A gift-card balance cannot go below zero.
- The public database role cannot read customers.
- The nine current URLs exist, and `book.bamdetailingllc.com` points at `/book`.
- The site stays `noindex` unless `PRODUCTION=true`.
