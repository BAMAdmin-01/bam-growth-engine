# ADR 0017: BAM-owned gift card ledger in Supabase

- Status: Proposed
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner), lead architect

## Context

BAM already sells gift cards (including a holiday bonus). Stripe, the chosen website payment processor (ADR 0003), has no native gift-card product comparable to Square Gift Cards. A coupon or promotion code is not a stored-value card: it cannot hold a remaining balance, be partially redeemed, or be emailed as a code with an expiry policy BAM controls.

## Decision

Gift cards are a BAM-owned ledger in Supabase.

- `gift_cards` holds the code (hashed at rest, last-four shown), original and remaining balance in cents, status, purchaser and optional recipient, expiry (or none), and bonus-value rules.
- `gift_card_ledger` is an append-only list of issues, bonus grants, redemptions and refunds, each tied to a `booking_id` or order and to the Stripe PaymentIntent that funded the purchase (if bought with a card).
- Purchase of a gift card is a Stripe PaymentIntent (idempotency key `gift_<gift_card_id>`). Redemption happens on the BAM server at checkout: apply the balance first, then charge Stripe for any remainder. The remaining balance never goes below zero; concurrent redemptions are serialized with a row lock or a check constraint.
- Gift-card funds are a liability, not service revenue, until redeemed. How that liability is reflected in QuickBooks is part of the ADR 0004 audit (do not let the Stripe–QBO connector book a gift-card purchase as detailing income).

An alternative — keep selling cards only through a leftover Square Gift Cards account — is rejected as the default because the website processor is Stripe and it would split stored value across two processors. Revisit only if Bailey confirms Square gift cards are already in use and must be honored through a sunset period.

## Rationale / consequences

BAM owns the codes and balances, can run bonus promotions, and can apply a card at checkout next to Apple Pay and Google Pay. The tradeoff is that BAM, not a processor, is responsible for ledger integrity, fraud (code guessing, screenshots), and escheatment / expiry policy — confirm the legal rules with counsel (D10).
