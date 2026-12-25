# Gift cards

BAM sells gift cards on this site. The Urable API cannot create or look up a gift card, so BAM issues its own codes. Urable sync stays off. No live Stripe charge is made on staging.

## Sale

`/gift-cards` takes a preset or custom amount. The bounds are `GIFT_MIN_CENTS` ($25) and `GIFT_MAX_CENTS` ($500) in `packages/booking-core/src/gift-amounts.ts`. There is no holiday price and no bonus.

Payment uses Stripe test mode when a test key is set, and a labeled preview charge otherwise. Card numbers are not stored. A successful `payment_intent.succeeded` webhook issues the card once. A repeated event does not issue a second card.

The code looks like `BAM-XXXX-XXXX`. It does not use `0`, `O`, `1`, or `I`. The ledger stores a hash. The email preview shows the code once, because that page stands in for the email. The email provider stays off on staging. The send is only a log line.

Gift cards never expire.

## Redemption

On the Pay step, “Have a gift card?” checks the code on the server.

A BAM code is applied to the deposit first. Any value still on the card, up to the remaining balance of the visit, is recorded for the final invoice and is taken off the card so another booking cannot spend it. The page shows the remaining card balance. If the card covers the deposit, nothing is charged today. The customer still confirms the booking.

A code that is not a BAM code, and that has a basic shape, is stored as an existing Urable gift card. The site does not invent a balance, does not reduce the deposit, and flags the booking `Existing Urable gift card - apply on final invoice in Urable`. The customer sees: “We'll apply your existing gift card to your final invoice.” The code is masked after entry.

## Urable payload

Nothing is written to Urable. `urableGiftSync` builds the payload the job sync would send later:

- A BAM redemption is a credit line labeled `Gift card BAM-XXXX-XXXX` for the amount taken from the card.
- An existing Urable card is a note on the job with the entered code and the flag above.

## Accounting

A gift card sale is a liability until the card is redeemed. It is not detailing income on the day it is sold. The CPA should confirm how that liability is recorded in QuickBooks. The Stripe–QuickBooks connector must not book the purchase as service revenue.

Urable-issued cards that are already in customers’ hands stay valid. They are honored on the final invoice inside Urable. This site does not reject them.

## Admin

`/admin/gift-cards` is on the same noindex staff path as the rest of `/admin`. It lists the last four characters, balances, and the ledger. Adjust and void require a reason. The full code is not shown.
