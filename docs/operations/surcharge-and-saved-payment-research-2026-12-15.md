# BAM Mobile Detailing LLC: Credit Card Surcharge and Saved Payment Method for the Balance

**Research date:** December 15, 2026 (ET)
**Prepared for:** Bailey Morgerson, BAM Mobile Detailing LLC (Lexington, KY)
**Scope:** (a) passing eligible credit card processing fees to customers with upfront disclosure; (b) requiring a saved payment method to collect the remaining balance after the service.
**Status:** Research only. Nothing was built, enabled, signed up for, or purchased. Both features stay disabled until Bailey approves them.

> **This is not legal, tax, or accounting advice.** It summarizes public sources. Surcharging and stored-credential rules are card-network contract rules plus consumer-protection law, and both can change. A Kentucky attorney and a CPA should review before anything is turned on.

## How to read the labels

- **Verified**: stated by the cited primary or authoritative source (statute, regulation, card-network document, Stripe docs, SEC filing, reputable news report of a court hearing).
- **Inferred**: my reasoning from verified facts, or a secondary source that isn't authoritative. Treat it as a working assumption.
- **Unknown**: I couldn't confirm it from a public authoritative source. It needs an answer from Stripe, Urable, the CPA or a lawyer.

---

## 0. Summary of key findings

1. **Kentucky appears to allow credit card surcharging.** I found no Kentucky statute that bans or caps surcharges by private businesses. The binding limits come from card-network rules and Kentucky's general consumer-protection law (KRS 367.170). It's **Verified** that no surcharge provision appears in the KRS chapter indexes I checked. The conclusion that Kentucky has no such law is **Inferred**, because it's based on the absence of a law and is supported by secondary sources. A lawyer should confirm.
2. **Visa's current US cap is 3.00%**, and a surcharge also can't exceed the merchant's cost of acceptance. **Verified** (Visa rules, October 2026 edition).
3. **The pending Visa/Mastercard merchant settlement would keep Visa at 3% and lower Mastercard's cap from 4% to 3%.** It isn't final. The court held the final-approval hearing on Nov 16, 2026, and the judge hadn't ruled as of Nov 17, 2026. **Verified.** Whether a ruling has come since then is **Unknown**.
4. **Debit and prepaid cards can never be surcharged, and that includes a debit card run "as credit."** **Verified** (Visa).
5. **A surcharge must be disclosed before payment, shown as its own line on the receipt, and refunded in full or pro rata when a payment is refunded.** **Verified** (Visa, Stripe).
6. **Stripe has native surcharging, but it's in public preview** and requires preview API version 2026-03-25.preview. Stripe lists the US limit as "Credit cards only", maximum 3%. **Verified.**
7. **Kentucky regulation lists automobile detailers as a nontaxable service enterprise** (103 KAR 26:010). HB 487 (2018) taxed janitorial services, including carpet and upholstery cleaning, but didn't name auto detailing. The regulation text is **Verified**. Whether any BAM service or product sale falls into a taxable category is **Unknown** and is a question for the CPA.
8. **Stripe supports saving a card for the balance**, using a PaymentIntent with `setup_future_usage=off_session` or a SetupIntent. The customer must give explicit consent that covers the amount or how it's calculated, the timing, and the cancellation and refund terms, and BAM must keep a record of that consent. **Verified** (Stripe, Visa stored-credential framework, Amex).
9. **Urable can't be the system of record for card payments.** Its API records payments only as cash, check, other or none, and it has no refund operation. That comes from BAM's earlier Urable API review, which I didn't re-check today. Stripe has to be the system of record.

---

## 1. Kentucky law on surcharges, cash discounts, convenience fees and service fees

| Item | Finding | Label | Source |
|---|---|---|---|
| Surcharge ban or cap in Kentucky | No Kentucky statute that bans or caps credit card surcharges by private businesses turned up. I checked the indexes of KRS Chapter 365 (Trade Practices), Chapter 367 (Consumer Protection) and Chapter 434 (Offenses Against Property by Fraud) for provisions on surcharges, credit cards and payment methods. | Inferred (absence) | https://apps.legislature.ky.gov/law/statutes/chapter.aspx?id=39074 ; https://apps.legislature.ky.gov/law/statutes/chapter.aspx?id=39092 ; https://apps.legislature.ky.gov/law/statutes/chapter.aspx?id=39311 |
| Secondary confirmation | Payment-industry guides dated October 2025 and October 2026 say Kentucky has no surcharge statute and that surcharging is legal there under card-network rules. | Inferred (secondary) | https://orbixpayments.com/pos/guides/kentucky-credit-card-surcharge-laws ; https://www.nickel.com/surcharge-laws/kentucky |
| 2013 bills | HB 259 (2013) would have regulated surcharges, and HB 256 (2013) would have banned them. Neither became law. | Inferred (secondary) | https://www.nickel.com/surcharge-laws/kentucky ; https://orbixpayments.com/pos/guides/kentucky-credit-card-surcharge-laws |
| 2024–2026 changes | I found no Kentucky law on surcharging enacted in 2024–2026. The 2025 act that amends KRS 434.560 deals with gift cards, not surcharges. | Inferred | https://apps.legislature.ky.gov/law/acts/25RS/documents/0038.pdf |
| Visa's list of restricting states | Visa's US surcharge Q&A (version dated Feb 15, 2024) lists CT, ME, MA, OK and Puerto Rico as prohibiting surcharging, and CO, MN, NJ and NY as having surcharge requirements. Kentucky isn't on either list. Visa says the list may be out of date and isn't legal advice. | Verified (Visa's understanding as of 2024) | https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchant-surcharging-qa-for-web.pdf |
| Consumer protection | KRS 367.170 makes "unfair, false, misleading, or deceptive acts or practices in the conduct of any trade or commerce" unlawful. A surcharge that's hidden, shown only after payment, or labeled as something else could be challenged under it. | Verified (statute text); application to surcharges Inferred | https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=34914 |
| Cash discounts | Federal law bars card issuers from prohibiting cash discounts, and a discount that's clearly disclosed and offered to all buyers isn't a finance charge (15 U.S.C. 1666f). The Durbin Amendment bars networks from stopping discounts for paying by cash, check, debit or credit. It defines a "discount" as a reduction from the price customers are told is the regular price, not a price increase (15 U.S.C. 1693o-2). | Verified | https://www.law.cornell.edu/uscode/text/15/1666f ; https://www.law.cornell.edu/uscode/text/15/1693o-2 |
| Kentucky limits on convenience or service fees | I found no Kentucky statute that specifically covers convenience or service fees. KRS 367.170 still applies to misleading fees. | Inferred (absence) | https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=34914 |
| FTC fee rule | The FTC Rule on Unfair or Deceptive Fees (16 CFR Part 464) covers only live-event tickets and short-term lodging, so it doesn't apply directly to detailing. Its "clear and conspicuous" standard is still a useful benchmark. | Verified (scope) | https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-464 |
| Misleading secondary claims | One secondary source says federal law caps surcharges at 4% and that the Durbin Amendment makes surcharging debit cards illegal. I found no support for either claim in the primary sources. The debit prohibition comes from card-network rules. | Inferred | https://merchantcostconsulting.com/lower-credit-card-processing-fees/kentucky-credit-card-surcharge-laws/ |

---

## 2. Card-network surcharge rules

### 2.1 Caps

| Network | Current cap | Label | Source |
|---|---|---|---|
| Visa (US) | "The Credit Card Surcharge maximum amount is 3.00%." A brand-level surcharge also can't exceed the merchant's Visa surcharge cap, and "in no case" can a surcharge exceed the maximum cap. | Verified (Visa rules, edition Oct 24, 2026) | https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf |
| Visa Q&A | The surcharge is limited to the merchant discount rate for the applicable credit card or 3%, whichever is lowest. | Verified | https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchant-surcharging-qa-for-web.pdf |
| Mastercard (current) | "The Maximum Surcharge Cap - 4%", and no more than the merchant's average effective rate for accepting Mastercard credit. | Verified | https://www.mastercard.com/us/en/business/support/merchant-surcharge-rules.html |
| Pending settlement | Within 90 days after the Settlement Approval Date, Visa and Mastercard would each allow surcharging at the brand level or the product level, but not both. Each surcharge would be capped at "the lesser of 3% or the merchant's ... Cost of Acceptance." A merchant that can't determine its cost may treat it as 3%. For Mastercard, this would lower the cap from 4% to 3%. | Verified (agreement text) | https://www.sec.gov/Archives/edgar/data/1403161/000140316125000093/vex991settlementagreementf.htm |
| Settlement status | The court granted preliminary approval on June 9, 2026 and held the final-approval hearing on Nov 16, 2026. The judge said he hadn't decided and would rule as soon as possible. The settlement wasn't final as of mid-November 2026. | Verified as of Nov 17, 2026 | https://www.paymentsdive.com/news/visa-mastercard-face-possible-trial/874834/ ; https://bpgms.com/blog/visa-mastercard-settlement-merchant-card-fees |
| State law preserved | The settlement says its rule changes don't affect a merchant's duties under state laws on surcharging credit or debit cards. | Verified | https://www.sec.gov/Archives/edgar/data/1403161/000140316125000093/vex991settlementagreementf.htm |
| American Express | Amex bars merchants from imposing "restrictions, conditions, disadvantages, or fees when the Card is accepted that are not imposed equally on all Other Payment Products, except for electronic funds transfer, or cash and check." A credit card surcharge applied equally to every card brand fits that wording. Amex allows disclosed discounts for other payment methods. | Verified (rule text); "an equal surcharge is allowed" is Inferred | https://www.americanexpress.com/content/dam/amex/us/merchant/merchant-rules/Rules_EN.pdf |
| Discover | Discover's current merchant rules on surcharging cardholders aren't publicly posted. QuickBooks' own surcharging feature blocks Discover, along with Amex, debit, prepaid and Apple Pay. | Unknown | https://quickbooks.intuit.com/learn-support/en-us/help-article/process-credit-card-payments/add-surcharge-customer-invoice-payments-quickbooks/L6Sg9UWf9_US_en_US |

**Practical cap for BAM (Inferred):** use one brand-level rate no higher than **3%**, and no higher than BAM's actual cost of acceptance. That stays within today's Visa cap, today's Mastercard cap, and the settlement caps if they take effect. The competitors' blanket 3.5% is above the Visa cap and above Stripe's US maximum.

### 2.2 Registration and notification

| Item | Finding | Label | Source |
|---|---|---|---|
| Visa notice | The merchant must notify its acquirer in writing at least 30 calendar days before publicly announcing surcharging or first charging a surcharge, whichever comes first. | Verified | https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf ; https://usa.visa.com/support/small-business/regulations-fees.html |
| Visa registration | Visa no longer requires merchants to register with Visa itself. | Inferred (secondary sources) | https://www.nickel.com/surcharge-laws/kentucky |
| Mastercard notice and registration | Mastercard's rules page says the merchant must give advance notice to both Mastercard and its acquirer at least 30 days before starting. Its registration form now says Mastercard "is presently no longer requiring that U.S. merchants register" while it updates its rules. The two Mastercard pages conflict. | Verified (both pages); conflict unresolved | https://www.mastercard.com/us/en/business/support/merchant-surcharge-rules.html ; https://www.mastercard.com/us/en/business/support/merchant-surcharge-rules/form.html |
| Settlement notice terms | The merchant gives its acquirer at least 30 days' advance written notice. The notice names the merchant, says whether surcharging is at the brand or product level, states the amount, and names any processor or third-party agent used. | Verified (not yet in effect) | https://www.sec.gov/Archives/edgar/data/1403161/000140316125000093/vex991settlementagreementf.htm |
| Stripe as processor | For BAM, Stripe is the processor/acquirer. The surcharge docs don't say whether Stripe wants notice or handles network notification. | Unknown | https://docs.stripe.com/payments/cards/surcharge |

### 2.3 Disclosure and receipts

| Item | Finding | Label | Source |
|---|---|---|---|
| Point of entry and point of sale | Visa requires clear, prominent disclosure at both the point of entry and the point of transaction. For e-commerce, the point of entry is the first page that references the credit card brands accepted, and the checkout page must show the disclosure too. Both need at least 10-point Arial. | Verified | https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf |
| Content at the point of transaction | The disclosure must include the exact amount or percentage, a statement that the merchant assesses the surcharge and that it applies only to credit transactions, and (in the US) a statement that it isn't greater than the merchant discount rate for Visa credit. | Verified | same |
| Option to cancel | For e-commerce, the cardholder must be able to cancel after the surcharge is disclosed. | Verified | same |
| Receipt | The surcharge must be "clearly disclosed on the Transaction Receipt." Mastercard requires the dollar amount on the receipt. | Verified | same ; https://www.mastercard.com/us/en/business/support/merchant-surcharge-rules.html |
| Settlement disclosure terms | Disclosure at the point of interaction must name the credit cards that carry a surcharge, state the amount, and say the merchant imposes it. The receipt must show the dollar amount. | Verified (not yet in effect) | https://www.sec.gov/Archives/edgar/data/1403161/000140316125000093/vex991settlementagreementf.htm |
| Transaction data | The surcharge must be included in the transaction amount and identified in the transaction data (Field 28, per Visa's Q&A). Stripe's surcharge parameter records it. | Verified | https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf ; https://docs.stripe.com/payments/cards/surcharge |
| Equal treatment | Visa bars surcharging Visa cards if a competing brand prohibits surcharging, unless specific conditions are met. | Verified | https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf |
| Enforcement | Visa says the acquirer of a merchant caught surcharging improperly may face an immediate US $1,000 fine. | Verified | https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchant-surcharging-qa-for-web.pdf |

### 2.4 Debit and prepaid prohibition

- US merchants can't surcharge Visa debit or prepaid cards. **Verified.** https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchant-surcharging-qa-for-web.pdf
- "Debit as credit": a debit card is still a debit card even if the customer chooses "credit." **Verified.** Same source.
- A device that offers "credit" and "debit" buttons must not surcharge debit either way, and must make clear that surcharges don't apply to debit. **Verified.** https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf
- Mastercard: fees aren't allowed on Debit Mastercard or Mastercard prepaid cards. **Verified.** https://www.mastercard.com/us/en/business/support/merchant-surcharge-rules.html
- If Stripe reports the funding type as `unknown`, treat the card as not surchargeable. **Inferred** (the conservative choice).

### 2.5 Deposit vs balance

- The network caps and rules apply to each transaction, and the surcharge is part of that transaction's amount. **Verified** (Visa: the surcharge is included in the transaction amount). https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf
- So a surcharge can apply to the deposit transaction and separately to the balance transaction. Each is calculated on its own transaction amount, disclosed before it's charged, and capped. **Inferred.**
- The customer isn't present when the balance is charged off-session, so disclosure and consent have to be captured at booking. Visa's stored-credential consent must cover any "convenience fee or surcharge (if permitted and applicable)." The consent element is **Verified**; the timing approach is **Inferred.** https://usa.visa.com/dam/VCOM/global/support-legal/documents/stored-credential-transaction-framework-vbs-10-may-17.pdf
- The base for the percentage should be the amount actually charged on that transaction after discounts, because Visa requires surcharges to be figured after discounts. Whether travel fees count as part of the base is a question for the lawyer or CPA. **Inferred.**
- Whether Stripe's surcharge preview supports off-session merchant-initiated charges is **Unknown**.

---

## 3. Stripe

| Item | Finding | Label | Source |
|---|---|---|---|
| Does Stripe allow it? | Yes. "Collect surcharges" is marked **Public preview**. In the US it covers credit cards only, with a 3% maximum. It's available on Visa, Mastercard, Amex, Discover and other networks. | Verified | https://docs.stripe.com/payments/cards/surcharge |
| What Stripe requires of the merchant | Calculate permissible amounts within the law, network rules and cost of acceptance; notify the acquirer or network if required; surcharge consistently across networks; disclose conspicuously before purchase and separately on the receipt; let the customer cancel or switch payment method after disclosure. The merchant is responsible for any fines. | Verified | same |
| API version | Requires API version 2026-03-25.preview. Whether BAM's Stripe account has preview access is **Unknown**. | Verified / Unknown | same |
| Availability check | When a payment method is attached, Stripe returns `amount_details.surcharge.status` (`available` or `unavailable`) based on country and funding type, plus `maximum_amount`. Stripe validates the surcharge against that maximum unless validation is disabled. Stripe says the maximum is a technical limit, not a suggested amount. | Verified | same |
| Amount handling | The top-level `amount` must include the surcharge, and the surcharge is passed separately in `amount_details[surcharge][amount]`. At capture the surcharge can be reduced but never increased. | Verified | same |
| Invoices | "Surcharging isn't available for invoices, including ... payments on the hosted invoice page." If the balance were collected through Stripe invoices, it couldn't be surcharged that way. | Verified | same |
| Automatic surcharge | A separate **private preview** calculates surcharges through third-party providers (Yeeld, InterPayments) in Checkout. Best avoided for now, because it adds vendors and possibly cost. | Verified | https://docs.stripe.com/payments/checkout/surcharge/automatic-surcharge |
| Funding detection | `card.funding` is one of `credit`, `debit`, `prepaid` or `unknown`. | Verified | https://docs.stripe.com/api/payment_methods/object |
| Checking before confirmation | With ConfirmationTokens, the server reads `payment_method_preview.card.funding` before confirming. Stripe notes that client-side filtering doesn't stop a customer from submitting, so the server must do the check. | Verified | https://docs.stripe.com/payments/finalize-payments-on-the-server ; https://docs.stripe.com/payments/mobile/filter-card-funding ; https://docs.stripe.com/api/confirmation_tokens/object |
| Wallets (Apple Pay, Google Pay, Link) | The PaymentMethod card object includes the wallet type, but I couldn't confirm that `funding` is always filled in for wallet payments. | Unknown | https://docs.stripe.com/api/payment_methods/object |
| Refunding surcharges | The merchant must return the full surcharge on a full refund and a prorated share on a partial refund. | Verified | https://docs.stripe.com/payments/cards/surcharge ; Visa rules: https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf |
| Processing fees on refunds | Stripe doesn't return its processing fees when a payment is refunded (standard pricing). | Verified | https://support.stripe.com/questions/understanding-fees-for-refunded-payments |
| Receipts | Stripe's prebuilt receipts show the surcharge. Custom receipts must show it as a separate line. | Verified | https://docs.stripe.com/payments/cards/surcharge |

### 3.1 Stripe standard US pricing (for BAM's own cost reference)

| Item | Published price | Label | Source |
|---|---|---|---|
| Domestic cards, online | 2.9% + $0.30 per successful transaction | Verified | https://stripe.com/pricing ; https://stripe.com/pricing/local-payment-methods |
| Manually entered cards | +0.5% | Verified | https://stripe.com/pricing/local-payment-methods |
| International cards | +1.5% | Verified | same |
| Currency conversion | +1% if required | Verified | same |
| ACH Direct Debit | 0.8%, capped at $5.00 | Verified | https://stripe.com/pricing |
| Link | 2.9% + $0.30 for domestic cards. Instant Bank Payments via Link: 2.6% + $0.30 (Stripe blog, Oct 2024). | Verified | https://stripe.com/pricing ; https://stripe.com/blog/reduce-payments-costs-with-instant-bank-payments-via-link |
| Card-present (Terminal) | 2.7% + $0.05 | Verified | https://stripe.com/pricing |
| Refunds | No fee to issue card refunds on standard pricing, but the original processing fees aren't returned | Verified | https://support.stripe.com/questions/understanding-fees-for-refunded-payments |
| Disputes | A dispute received fee is charged when a dispute opens and is generally nonrefundable. A separate dispute countered fee applies when the merchant responds manually, and it's returned if the merchant wins. That fee was added on June 17, 2025. The US dollar amounts weren't shown on the pages I could load. | Verified (structure); amounts Unknown | https://docs.stripe.com/disputes/how-disputes-work ; https://support.stripe.com/questions/june-2025-pricing-updates-for-disputes |
| BAM's actual cost of acceptance | Depends on BAM's card mix and any custom pricing. | Unknown | Check BAM's Stripe Dashboard statements |

**Cost-of-acceptance note (Inferred):** On Stripe's flat 2.9% + $0.30, the percentage is below 3%, but the $0.30 fixed fee raises the effective rate on small charges. On a small 25% deposit, a percentage surcharge could end up above or below BAM's actual cost on that transaction, depending on how cost of acceptance is measured. Confirm the allowed measure with Stripe and the CPA before choosing a rate.

---

## 4. Alternatives

| Option | How it works | Pros | Cons | Legality in KY | Label / source |
|---|---|---|---|---|---|
| Credit card surcharge | Add a fee only to credit card payments | Only credit card users pay it; debit and prepaid pay the base price | Complex compliance (notice, disclosure, receipt, funding checks); customer friction; harder to disclose a surcharge on the off-session balance charge | Appears allowed; network rules apply | Inferred; see sections 1–2 |
| Cash discount | Post the card price as the regular price and discount cash or check | Protected by federal law; can apply across card types | The online checkout is card-based, so cash payment is rare, and posted prices go up | Appears allowed | Verified federal basis: https://www.law.cornell.edu/uscode/text/15/1666f ; https://www.law.cornell.edu/uscode/text/15/1693o-2 |
| Dual pricing | Show the card price and the cash/ACH price side by side | Clear; debit can pay the card price | Visa treats a posted cash price plus an added card fee as a surcharge, so both totals must be displayed | Appears allowed | Verified Visa position: https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchant-surcharging-qa-for-web.pdf ; the settlement allows dual pricing: https://www.sec.gov/Archives/edgar/data/1403161/000140316125000093/vex991settlementagreementf.htm |
| Convenience fee | A fee for using an alternative payment channel | None for BAM | Visa allows it only for a genuine alternative channel outside the merchant's usual channels, and not when the merchant operates only in card-absent channels. It must be a flat amount and apply to all payment forms in that channel. An online-only checkout doesn't qualify. Calling a surcharge a "convenience fee" or "service fee" would disguise it. | Not suitable | Verified: https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf |
| ACH Direct Debit | The customer pays from a bank account | 0.8%, capped at $5; no card surcharge rules | Slower; needs a mandate; returns and disputes are possible; may convert fewer customers | Allowed | Verified pricing: https://stripe.com/pricing ; mandates: https://docs.stripe.com/payments/ach-direct-debit |
| Link / wallets | Faster checkout | Can raise conversion | Link card payments cost the same as cards; wallet funding detection is uncertain | Allowed | Verified: https://stripe.com/pricing |
| Absorb the fees | BAM pays processing costs | Simplest, with no compliance burden | BAM carries the cost | Allowed | Inferred |

**Option for review (Inferred):** If Bailey wants to recover fees without the complexity of surcharging, offering bank payment (ACH) at the base price is simpler. If surcharging is chosen, build it as credit-only, capped at the lower of 3% and BAM's cost, fully disclosed, and off by default.

---

## 5. Saved payment method for the remaining balance

| Item | Finding | Label | Source |
|---|---|---|---|
| Saving during the deposit | Set `setup_future_usage=off_session` on the deposit PaymentIntent (or `payment_intent_data.setup_future_usage` in Checkout) to save the card for later off-session charges, such as later fees. Stripe recommends linking to the terms on saved payment usage. | Verified | https://docs.stripe.com/payments/save-during-payment |
| SetupIntent | A SetupIntent saves a payment method without taking a payment and authenticates it when required. Later charges use off-session payments. | Verified | https://docs.stripe.com/payments/save-and-reuse |
| Off-session charge | Create a PaymentIntent with the saved PaymentMethod, `off_session=true` and `confirm=true`. A failure returns HTTP 402 with status `requires_payment_method`, and the customer should be told to come back and complete the payment. If the decline code is `authentication_required`, the customer can authenticate using the PaymentIntent client secret. | Verified | https://docs.stripe.com/payments/save-and-reuse |
| What an MIT is | A merchant-initiated transaction (MIT) is started by the merchant without the customer, under an earlier agreement to store and use the credentials. | Verified | https://docs.stripe.com/payments/cits-and-mits |
| Consent terms (Stripe) | Terms for offline charges must include the customer's agreement that the merchant may start payment(s) for specified transactions, the expected timing and frequency, how the amount is determined, and the cancellation policy if it's a subscription. Keep a record of the written agreement, and use the payment method only for the purposes in the terms. | Verified | https://docs.stripe.com/payments/save-and-reuse ; https://docs.stripe.com/payments/cits-and-mits |
| Visa stored credentials | The agreement must cover how the credential will be used, how the customer will be told of changes, an expiry date if there is one, cancellation and refund policies, the merchant's location, the transaction amount or how it's calculated, any surcharge (if permitted), and the event that triggers the charge. Don't charge after cancellation or beyond the agreed period. Keep the agreement and give it to the issuer on request. | Verified | https://usa.visa.com/dam/VCOM/global/support-legal/documents/stored-credential-transaction-framework-vbs-10-may-17.pdf |
| Card brand change | If Card Account Updater changes a saved card's brand, get a new cardholder agreement before making MITs. | Verified | https://docs.stripe.com/payments/cits-and-mits |
| Amex | The merchant must get consent before storing credentials and consent to start MITs. For delayed delivery, mark the first charge as a deposit and the second as a balance, authorize each separately, and submit the balance only after the services are rendered. | Verified | https://www.americanexpress.com/content/dam/amex/us/merchant/merchant-rules/Rules_EN.pdf |
| SCA | Strong Customer Authentication is a European (PSD2) rule for businesses and customers in the EEA. It doesn't apply to a Kentucky business serving US customers, but the integration should still be able to handle authentication if a bank asks for it. | Verified | https://docs.stripe.com/strong-customer-authentication |
| Idempotency | Stripe idempotency keys stop retries from creating duplicate objects. In API v1, keys are removed after at least 24 hours. BAM should also keep its own unique key for each booking and balance charge, and check for existing charges before retrying after 24 hours. | Verified (Stripe); BAM design Inferred | https://docs.stripe.com/api/idempotent_requests |
| Raw card data | Use Stripe Elements or the Payment Element so card details go straight to Stripe. | Verified (Stripe.js is loaded from Stripe) | https://docs.stripe.com/payments/finalize-payments-on-the-server |

### 5.1 Declines, refunds and disputes

- **Declines:** Don't retry blindly after a failure. Send the customer a secure payment link, let them use a different payment method, and hand the booking to staff after a set number of attempts. **Inferred**, based on Stripe's guidance to notify the customer. https://docs.stripe.com/payments/save-and-reuse
- **Refunds:** Handle them in Stripe. Refund surcharges in full or pro rata. Stripe keeps the original processing fees. **Verified.** https://docs.stripe.com/payments/cards/surcharge ; https://support.stripe.com/questions/understanding-fees-for-refunded-payments
- **Disputes:** An off-session charge can be disputed as unauthorized or as not matching what was described. Keep the accepted consent text and its version, the timestamp, IP address and user agent, the itemized invoice, proof the service was completed, and receipts as evidence. A separate refund can't be issued while a dispute is open. The dispute mechanics are **Verified**; the evidence list is **Inferred**. https://docs.stripe.com/disputes/how-disputes-work
- **Duplicate collection:** There's a risk if staff also collect the balance in person or through Urable. Before charging, check Stripe and BAM's records for any earlier balance payment. **Inferred.**

### 5.2 Fit with Urable

From BAM's earlier Urable API review (`/workspace/bam-growth-engine/urable/urable-integration-requirements.md`):

- Urable's payment `paymentMethod` options are cash, check, other and none, so it can't record card payments. **Verified** in that review.
- There's no refund operation. **Verified** in that review.
- Recording a payment can trigger receipts, notifications and QuickBooks sync unless `imported: true` is set. **Verified** in that review.
- There are no idempotency keys and no webhooks. **Verified** in that review.

**Conclusion (Inferred):** Stripe is the system of record for the deposit, the balance, refunds and disputes. Urable would get at most an approved note or an "other" payment record, and only after Bailey approves writes. Urable writes stay disabled.

---

## 6. Accounting and sales tax

| Item | Finding | Label | Source |
|---|---|---|---|
| Are detailing services taxable in Kentucky? | 103 KAR 26:010 lists "Automobile detailers" as an example of nontaxable service enterprises. These businesses are treated as consumers of the property they use incidentally in providing the service. | Verified | https://www.law.cornell.edu/regulations/kentucky/103-KAR-26-010 |
| HB 487 (2018) | Starting July 1, 2018, HB 487 taxed janitorial services, "including but not limited to residential and commercial cleaning services, and carpet, upholstery, and window cleaning services," along with other services. It didn't name auto detailing or car washing. | Verified | https://revenue.ky.gov/News/Publications/Sales%20Tax%20Newsletters/Sales%20Tax%20Facts%202018%20-%20May.pdf |
| Current statute | KRS 139.200 (effective Aug 1, 2026) lists taxable services (g) through (ay). None of them names auto detailing or vehicle washing. | Verified | https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=58186 |
| Risk area | Tax could apply if BAM sells products to customers, or if the Department of Revenue treated interior upholstery cleaning as janitorial. | Unknown | CPA to confirm |
| Gross receipts | KRS 139.010 defines gross receipts and sales price as the total consideration, with no deduction for the retailer's costs, including "all taxes imposed on the retailer, or any other expense of the retailer." If a sale is taxable, a surcharge is likely part of taxable gross receipts. | Verified (definition); application Inferred | https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=58185 |
| Sales tax on surcharges in Kentucky | I found no Kentucky ruling on surcharges. The question doesn't matter if BAM's services aren't taxable. | Unknown | CPA to confirm |
| Gross vs net revenue | Under ASC 606, a principal records revenue gross, while an agent records only its fee or commission. BAM provides the detailing itself and pays processing as its own cost, so surcharges collected from customers most naturally count as part of BAM's gross revenue, with processing fees recorded as an expense. | Inferred | https://viewpoint.pwc.com/dt/us/en/fasb/GAAP/Codification/Codification/210275.html |
| QuickBooks Online | QBO's own surcharging for invoice payments records surcharge income separately, shows the surcharge as its own line, and refunds it in full or pro rata. QBO sets fixed rates and turns off debit, prepaid, Apple Pay, Amex and Discover. BAM's custom checkout would instead record the surcharge as its own line or item, mapped to an income account the CPA chooses. | Verified (QBO feature); BAM mapping Inferred | https://quickbooks.intuit.com/learn-support/en-us/help-article/process-credit-card-payments/add-surcharge-customer-invoice-payments-quickbooks/L6Sg9UWf9_US_en_US |
| Deposits | Deposits collected before the service are customer prepayments (a liability) until the service is performed. A forfeited deposit becomes income when it's forfeited. | Inferred | CPA to confirm |
| Double counting | Urable's QuickBooks sync could double count Stripe revenue if both systems sync to QuickBooks. | Inferred | BAM's earlier Urable review |

---

## 7. Disclosure copy examples (generic, not legal advice)

A lawyer should review all wording before use. The system fills in the bracketed values.

**Point of entry (the first page that mentions accepted cards, and Step 7 before card entry):**

> Credit card payments carry a [X]% credit card surcharge, charged by BAM Mobile Detailing. It applies only to credit cards, never to debit or prepaid cards, and is not more than our cost of accepting credit cards.

**Step 7, after the card is identified as a credit card and before payment:**

> Credit card surcharge ([X]%): $[amount]. Deposit due today: $[deposit] + $[surcharge] = $[deposit total]. You can go back and use a debit card or another payment method with no surcharge.

**Step 7, when a debit or prepaid card is detected:**

> No surcharge applies to debit or prepaid cards. Deposit due today: $[deposit].

**Deposit receipt:**

> Detailing services: $[services]  
> Multi-vehicle discount: −$[discount]  
> Travel fee: $[travel]  
> Booking total: $[total]  
> Deposit (25%): $[deposit]  
> Credit card surcharge ([X]%): $[surcharge]  
> Paid today: $[deposit + surcharge]  
> Remaining balance: $[balance] (charged after your service is complete)

**Saved payment method authorization (required, and separate from marketing consent):**

> I authorize BAM Mobile Detailing LLC, [city], Kentucky, to securely save this payment method with Stripe and to charge it for the remaining balance of this booking after my service is complete. The balance is the booking total shown above, $[balance], adjusted only for changes I approve. If I pay the balance with a credit card, a [X]% credit card surcharge of up to $[amount] may apply, as disclosed here; debit and prepaid cards are never surcharged. BAM will send me an itemized receipt. If the charge is declined, BAM will contact me to arrange payment. I can update my payment method by contacting BAM at [contact]. Refunds follow BAM's cancellation and satisfaction policies: [links]. [Unchecked checkbox] I agree.

Keep this box unchecked by default. Make it required only if Bailey decides a saved payment method is mandatory. Don't bundle it with marketing consent. This design choice is **Inferred** from the consent requirements above.

**Balance receipt:**

> Booking total: $[total]  
> Deposit paid: −$[deposit]  
> Approved changes: ±$[changes]  
> Balance charged: $[balance]  
> Credit card surcharge ([X]%): $[surcharge]  
> Total charged to card ending [1234]: $[balance + surcharge]

---

## 8. Configuration the checkout needs

Every flag defaults to **off**. None should be turned on in production without Bailey's approval.

**Flags**

- `SURCHARGE_ENABLED=false` (master switch)
- `SURCHARGE_APPLY_TO_DEPOSIT=false`, `SURCHARGE_APPLY_TO_BALANCE=false`
- `SAVED_PAYMENT_METHOD_REQUIRED=false`
- `AUTO_BALANCE_COLLECTION_ENABLED=false`
- `BALANCE_SURCHARGE_REQUIRES_PRIOR_DISCLOSURE=true`

**Rate and cap**

- `SURCHARGE_RATE_BPS`: configurable, and must be at or below the cap.
- `SURCHARGE_MAX_RATE_BPS=300`: 3.00%, the Visa US cap and the settlement cap.
- `SURCHARGE_COST_OF_ACCEPTANCE_BPS`: BAM's measured cost. The surcharge can't exceed it.
- `SURCHARGE_ROUNDING`: pick and document a rounding rule.
- The server calculates the surcharge; never trust the client. When Stripe returns `amount_details.surcharge.maximum_amount`, compare against it.

**Funding-type checks**

- On the server, read `payment_method_preview.card.funding` (ConfirmationToken) or `card.funding` (PaymentMethod) before confirming.
- Surcharge only when `funding == credit`. For `debit`, `prepaid` or `unknown`, apply no surcharge.
- Wallets: if funding is missing, apply no surcharge (wallet behavior is Unknown).
- Check funding again on the saved card before charging the balance.
- Record `card.brand`, `wallet.type` and `funding`.

**Disclosure points**

- The first page or step that references accepted card brands (point of entry).
- The Step 7 review, before card entry, and again after funding is known and before the Pay button.
- A back or cancel option after the disclosure.
- The balance authorization text at booking.
- A notice before the balance is charged (Inferred best practice).

**Receipt fields**

- Services, discounts, add-ons, travel fee, booking total, deposit, the surcharge as its own line with its rate, amount paid, remaining balance, card brand and last 4, and funding type.
- Refund receipts show the surcharge that was refunded.

**Consent text fields**

- `balance_authorization_text` and `balance_authorization_version`.
- The text must cover: authorization for BAM to start the charge, the amount or how it's calculated, timing (after the service is complete), any surcharge, what happens on a decline, how to update or cancel, a refund policy link, and the merchant's name and location.
- Store the accepted flag, timestamp, IP address and user agent, text version, and booking ID.

**Balance calculation**

- Balance = server-validated booking total − deposit actually received − approved changes or refunds. Never add the deposit's surcharge to the balance.
- Calculate any balance surcharge on the balance amount only.

**Safeguards against duplicate charges**

- A unique idempotency key for each booking and charge type (for example, `booking_<id>_balance_v<n>`).
- A database unique constraint allowing one successful balance charge per booking.
- Before charging, look up existing Stripe PaymentIntents for the booking.
- Lock the booking while charging, and handle the webhooks `payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded` and `charge.dispute.created`.

**Audit logging**

- Configuration changes: who, when, and old and new values.
- The funding decision and its reason for each transaction.
- Surcharge calculation inputs and outputs.
- Dates of notice to Stripe or the acquirer (the 30-day notice).
- Consent records.
- Every charge, retry, refund and dispute.
- Never log raw card data.

---

## 9. Questions for lawyer / CPA / Stripe

**Lawyer**

1. Can you confirm Kentucky has no statute or regulation limiting surcharges, cash discounts or service fees by private businesses, including any changes from 2024–2026?
2. Does KRS 367.170 set any specific disclosure expectations for online surcharges?
3. Is the saved-payment authorization wording sufficient, and is it acceptable to require a saved payment method as a condition of booking?
4. How should the 72-hour deposit forfeiture work with refunding surcharges?
5. Are there any Kentucky rules on automatic charges or stored credentials?

**CPA**

1. Can you confirm BAM's detailing services aren't taxable, and say whether any BAM service (such as interior or upholstery work) or product sale is taxable?
2. If any sale is taxable, is the surcharge part of gross receipts?
3. How should surcharge income, processing fees, deposits (as a liability), forfeited deposits, refunds and disputes be recorded in QuickBooks Online?
4. How can double counting between Stripe, Urable's QuickBooks sync and BAM be avoided?
5. How is surcharge revenue treated for income tax?

**Stripe**

1. Is surcharging (public preview) available on BAM's account, and is using a preview API acceptable for production?
2. Does Stripe require notice, or handle the 30-day acquirer and network notice?
3. How should "cost of acceptance" be measured on Stripe's flat pricing?
4. Does `card.funding` reliably report funding for Apple Pay, Google Pay and Link?
5. Can surcharges be applied to off-session, merchant-initiated balance charges?
6. What are the dispute fee amounts for BAM's account?
7. How does Stripe expect surcharges to be handled when a deposit is refunded?

**Urable**

1. How should Stripe deposits and balance payments be reflected in Urable, if at all, without sending duplicate receipts or creating duplicate QuickBooks entries?
2. Can staff see Stripe payment status without recording card payments in Urable?

**Discover**

1. What are Discover's current surcharge rules for US merchants? (Ask Stripe.)

---

## 10. Source list

- Kentucky Legislature, KRS indexes: https://apps.legislature.ky.gov/law/statutes/
- KRS 367.170: https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=34914
- KRS 139.010: https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=58185
- KRS 139.200: https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=58186
- 103 KAR 26:010: https://www.law.cornell.edu/regulations/kentucky/103-KAR-26-010
- KY Sales Tax Facts, May 2018: https://revenue.ky.gov/News/Publications/Sales%20Tax%20Newsletters/Sales%20Tax%20Facts%202018%20-%20May.pdf
- 2025 Ky. Acts ch. 38 (SB 130, gift cards): https://apps.legislature.ky.gov/law/acts/25RS/documents/0038.pdf
- Visa US Merchant Surcharge Q&A: https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchant-surcharging-qa-for-web.pdf
- Visa Core Rules and Visa Product and Service Rules (Oct 2026): https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf
- Visa merchant surcharging page: https://usa.visa.com/support/small-business/regulations-fees.html
- Visa stored credential framework: https://usa.visa.com/dam/VCOM/global/support-legal/documents/stored-credential-transaction-framework-vbs-10-may-17.pdf
- Mastercard surcharge rules: https://www.mastercard.com/us/en/business/support/merchant-surcharge-rules.html
- Mastercard surcharge form: https://www.mastercard.com/us/en/business/support/merchant-surcharge-rules/form.html
- Amex Merchant Rules (Oct 2026): https://www.americanexpress.com/content/dam/amex/us/merchant/merchant-rules/Rules_EN.pdf
- Settlement agreement (Visa 8-K, Exhibit 99.1, Nov 10, 2025): https://www.sec.gov/Archives/edgar/data/1403161/000140316125000093/vex991settlementagreementf.htm
- Payments Dive, Nov 17, 2026: https://www.paymentsdive.com/news/visa-mastercard-face-possible-trial/874834/
- BP Global Merchant Services settlement explainer: https://bpgms.com/blog/visa-mastercard-settlement-merchant-card-fees
- Stripe surcharging: https://docs.stripe.com/payments/cards/surcharge
- Stripe automatic surcharge: https://docs.stripe.com/payments/checkout/surcharge/automatic-surcharge
- Stripe PaymentMethod: https://docs.stripe.com/api/payment_methods/object
- Stripe ConfirmationToken: https://docs.stripe.com/api/confirmation_tokens/object
- Stripe finalize payments on the server: https://docs.stripe.com/payments/finalize-payments-on-the-server
- Stripe card funding filter: https://docs.stripe.com/payments/mobile/filter-card-funding
- Stripe save and reuse: https://docs.stripe.com/payments/save-and-reuse
- Stripe save during payment: https://docs.stripe.com/payments/save-during-payment
- Stripe CIT/MIT: https://docs.stripe.com/payments/cits-and-mits
- Stripe SCA: https://docs.stripe.com/strong-customer-authentication
- Stripe idempotency: https://docs.stripe.com/api/idempotent_requests
- Stripe disputes: https://docs.stripe.com/disputes/how-disputes-work
- Stripe refund fees: https://support.stripe.com/questions/understanding-fees-for-refunded-payments
- Stripe dispute fee changes: https://support.stripe.com/questions/june-2025-pricing-updates-for-disputes
- Stripe pricing: https://stripe.com/pricing ; https://stripe.com/pricing/local-payment-methods
- Stripe Link Instant Bank Payments: https://stripe.com/blog/reduce-payments-costs-with-instant-bank-payments-via-link
- Stripe ACH Direct Debit: https://docs.stripe.com/payments/ach-direct-debit
- 15 U.S.C. 1666f: https://www.law.cornell.edu/uscode/text/15/1666f
- 15 U.S.C. 1693o-2: https://www.law.cornell.edu/uscode/text/15/1693o-2
- 16 CFR Part 464: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-464
- QuickBooks surcharging: https://quickbooks.intuit.com/learn-support/en-us/help-article/process-credit-card-payments/add-surcharge-customer-invoice-payments-quickbooks/L6Sg9UWf9_US_en_US
- FASB ASU 2016-08 (PwC Viewpoint): https://viewpoint.pwc.com/dt/us/en/fasb/GAAP/Codification/Codification/210275.html
- Secondary (not authoritative): https://orbixpayments.com/pos/guides/kentucky-credit-card-surcharge-laws ; https://www.nickel.com/surcharge-laws/kentucky ; https://merchantcostconsulting.com/lower-credit-card-processing-fees/kentucky-credit-card-surcharge-laws/

*This isn't legal, tax, or accounting advice.*
