# Deposit payments

Staging only. `PRODUCTION` stays false. Live Stripe keys are refused. Do not turn on live mode, do not verify a production domain, and do not enable a paid Stripe product from this repository.

## What the site does

The pay step shows the booking summary and the five-minute hold. Continue opens a payment screen. That screen uses Stripe.js in test mode:

- Express Checkout Element at the top, ordered Apple Pay then Google Pay.
- Payment Element under it for card and US bank account (ACH). Wallets are turned off inside the Payment Element so they are not listed twice.
- Appearance uses BAM Blue `#364E9B` and Ubuntu.
- The pay button is BAM Yellow and reads “Pay deposit”.
- There is no card fee and no surcharge line.
- The site never collects or stores a raw card number. Stripe hosts the fields.
- The customer reaches `/book/requested/[bookingId]` only after the PaymentIntent is `succeeded`, or `processing` for a bank debit. A processing bank payment still shows Appointment Requested, plus “Your bank payment is processing.”
- When the hold hits 0:00 the payment form is blocked and the server cancels the unpaid test PaymentIntent.

The PaymentIntent asks for `card` and `us_bank_account`. If the Stripe account rejects bank debits, the server retries with card only. The window end time stays in the booking record for a later Urable sync. The customer sees the start time only.

## What Bailey has to do before this can go live

None of these steps are done here:

1. Put `pk_test_` / `sk_test_` (or `rk_test_`) on staging. They are not in this repo and they are not on the Vercel project yet. A `pk_live_` or `sk_live_` key is refused.
2. In the Stripe Dashboard, test mode only, enable US bank account (ACH) and Financial Connections if the bank tab should appear. Do not switch the account to live mode to do this.
3. Register the production domain for Apple Pay, and confirm Google Pay, only when a production domain exists. Wallets also need HTTPS and a phone or browser that supports them. Headless Chrome on this staging preview will not show them.
4. A live webhook signing secret, live keys, and any balance charge remain off until Bailey approves them. The saved-payment disclosure in the catalog is still not in effect.
