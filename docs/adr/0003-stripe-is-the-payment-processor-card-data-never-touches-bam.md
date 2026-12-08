# ADR 0003: Stripe is the payment processor; card data never touches BAM servers

- Status: Decided
- Date: 2026-12-07
- Deciders: Bailey Morgerson (owner)
- Supersedes: the 2026-12-07 draft that proposed Square Web Payments for the website

## Context

BAM already uses Stripe (alongside Urable) as a QuickBooks connection. On 2026-12-07 Bailey decided the new website will take deposits and payments through Stripe, not Square. Square's remaining role is unconfirmed (possibly retired, or in-person only) and must not be assumed away. See ../phase0-audit-architecture.md.

## Decision

The website takes all card and wallet payments through Stripe.

- The browser uses the Stripe Payment Element (preferred, so checkout stays on BAM's domain) or Stripe Checkout, with Apple Pay and Google Pay enabled.
- The server creates a PaymentIntent with the Stripe-Idempotency-Key header set to a deterministic value such as `dep_<booking_id>` for the deposit and `bal_<booking_id>` for the balance. A retry returns the first PaymentIntent instead of creating a second charge.
- `setup_future_usage` is set on the deposit PaymentIntent so the payment method can be reused, with the customer's consent, for the remaining balance and for documented no-show or late fees.
- Customers are created in Stripe (`stripe_customer_id` stored on the BAM customer). Card data never touches BAM servers (PCI SAQ A).
- Webhooks (`payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`, and subscription events if Billing is used) are verified with the Stripe-Signature header and the endpoint secret, then inserted into `webhook_inbox` keyed by Stripe `event.id`.
- Memberships: Stripe Billing subscriptions are the likely option (open, see D12). Gift cards: Stripe has no native gift-card product; see ADR 0017.

The publishable key is the only Stripe value allowed in the browser (`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`). Secret keys and webhook secrets stay in server-only Vercel env vars, with test-mode keys in local and staging and live keys in production. A restricted API key (Payments, Customers, and Billing only if needed) is preferred over a secret key with full access.

## Rationale / consequences

This matches how money already moves (Stripe is already connected to QuickBooks), keeps BAM in the lightest PCI scope, and uses Stripe's idempotency and webhook signing to prevent duplicate charges. It does **not** by itself prevent duplicate QuickBooks revenue: Stripe and Urable both post to QuickBooks today. That is ADR 0004.

Square is not the website processor. Confirm whether the Square account is still used for in-person payments or can be retired (D6b).
