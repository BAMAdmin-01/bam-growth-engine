# ADR 0004: Keep a single revenue story in QuickBooks (Urable invoices, matched Stripe payments)

- Status: Proposed (recommended default; waiting on the QBO connector audit)
- Date: 2026-12-07
- Updated: 2026-12-07 after Bailey reported that Stripe and Urable, not Square, are what currently connect to QuickBooks
- Deciders: Bailey Morgerson (owner), lead architect, bookkeeper (needed)

## Context

On 2026-12-07 Bailey confirmed that **Stripe and Urable** are the systems connected to QuickBooks today, not Square. The new website will also take deposits and payments in Stripe (ADR 0003). If both of the following happen, the same job is counted twice in the books:

1. The Stripe–QuickBooks connector posts the website PaymentIntent (or the Stripe payout) as a sale or sales receipt.
2. Urable's QuickBooks sync posts an invoice (and possibly a payment) for the same job.

The website must not write revenue to QuickBooks in the MVP. No live connector will be changed until the audit below is done and Bailey and the bookkeeper sign off. Square is not part of the known QBO path; confirm it is unused there (D6b).

## Options

### Option A (recommended default) — Urable posts the invoice; Stripe money is matched, not sold again

Urable remains the only system that creates invoices / sales in QuickBooks (one invoice per job). Website Stripe deposits and later balances stay in Stripe as payments against that job.

To make this safe, the existing Stripe–QuickBooks connector must be audited and, if it currently creates Sales Receipts or income for each charge, narrowed or paused so it does not also book those website charges as sales. The bookkeeper then matches Stripe deposits and payouts to the Urable invoices (as payments or undeposited funds), or Urable's own Stripe integration applies the already-collected payment to the job if it can.

This preserves today's invoice shape in QuickBooks and avoids a second sales document.

**Must be confirmed before this is locked in:**

- The exact name of the Stripe–QuickBooks app or connector, and which QuickBooks objects it creates (Sales Receipt, Payment, Journal Entry, Deposit / payout).
- Which QuickBooks objects Urable's sync creates (Invoice, Payment, Sales Receipt) and when (job scheduled vs completed, payment collected).
- Whether Urable already processes card payments itself, and whether that is also through Stripe (virtual shop, text-to-pay invoices, in-person readers).
- Whether Urable can attach an already-collected Stripe PaymentIntent to a job, or only charge a new payment. The public Urable Payments API only records cash, check, other, or none, and will not record a card payment without the processor transaction; `imported: true` suppresses QuickBooks sync. That may or may not apply to Urable's native Stripe integration.
- How the bookkeeper wants deposits (liability) vs recognized revenue (when the job is completed) to appear.

### Option B — Stripe is the only feed into QuickBooks

Turn off Urable's QuickBooks sync. Stripe (or its connector) is the only money path into QuickBooks. Urable is operations only. This is a larger change to current bookkeeping and is not the default.

### Option C — The website writes payments to QuickBooks against Urable invoices

A third writer, more custom work, and a higher chance of conflicts with the two existing connectors. Not recommended for the MVP.

## Decision (pending audit)

Pursue Option A unless the audit shows the Stripe connector cannot be scoped safely, in which case revisit Option B with the bookkeeper. Record the audit findings against dependency D1 before any connector is changed.

## Rationale / consequences

Bailey already has two writers into QuickBooks. The new website adds more Stripe charges, so the risk is already real and will grow. Option A keeps Urable as the job invoice, which matches how technicians work, and treats Stripe as cash movement to be applied, not a second sale. The cost is an explicit audit and likely a change to the Stripe connector's settings — after sign-off, not before.
