# BAM Checkout Redesign: Approved Development Direction (Bailey Morgerson, Dec 15 2026, verbatim)

Supersedes the previously proposed eight-step checkout and late contact capture recommendation.

## Design direction
Combine the strongest elements of Advanced Mobile Detailing and Mint Mobile Detail, using original BAM branding.
From Advanced: modern rounded tiles, bubbles, pills and selection cards; progressive vehicle selection with automatic size classification; early contact capture; sticky total and deposit summary; quick-pick appointment windows; clean, interactive application-like experience.
From Mint: clear typography and simple visual hierarchy; per-vehicle service selection; itemized checkout review; individual Edit links for each booking section; clear saved-progress messaging.
Use BAM Blue #364E9B, approved brand typography and authentic BAM photography. Avoid unnecessary gradients, decorative clutter, generic AI aesthetics and excessive dropdowns.

## Approved seven-step checkout
1. What are we detailing? ZIP eligibility check. Required year, make and model. Popular make/model tiles with searchable alternatives. Automatic vehicle classification with manual correction. Maximum two vehicles per online booking initially. Advertise the applicable 10% additional-vehicle discount.
2. Who's the detail for? Required name, mobile number and email before personalized service pricing. Explicit submission with clear saved-progress disclosure. Separate, unchecked consent options for eligible follow-up and marketing communications. Do not make marketing consent mandatory. Preserve public starting prices on service pages.
3. Choose your detail. Optional condition-assessment bubbles. Recommend services based on actual customer needs. Exact vehicle-specific pricing. Expandable inclusions, authentic photography and concise outcome-focused descriptions. Clearly identify the service selected for each vehicle.
4. Anything else? Modern selectable add-on cards. Per-vehicle upgrades and transparent prices. Preserve optional pet hair removal and existing condition logic. Allow customers to decline recommended upgrades.
5. Where should we come? Address autocomplete and actual road-mile verification. Existing priority-market rules and travel fee tiers. One travel fee per visit. Service access information and whether the customer will be present. Clearly disclose final travel fees before appointment selection.
6. When works for you? Four earliest available appointment windows. See more dates option and interactive calendar. Only display genuine availability. Preserve temporary appointment holds and server-side conflict checks.
7. Secure your detail. Editable itemized booking summary. Clearly distinguish total, deposit and remaining balance. 25% deposit. Clear cancellation, rescheduling and weather policies. Secure payment through Stripe.

## Payment decisions
We intend to pass eligible credit card processing fees to customers with upfront disclosure. Do not copy competitors' blanket 3.5% surcharge. (Kentucky law, card-network rules, Stripe requirements, eligible payment methods, disclosure and accounting are being researched separately; build only configurable plumbing.)
Debit and prepaid cards must not receive a credit card surcharge. Never disguise a prohibited surcharge as another fee.
Prepare configurable surcharge functionality but leave it disabled until approved.
We also intend to require a saved payment method for the remaining balance, subject to legal, Stripe and Urable integration review.
Design explicit authorization for future charges, secure Stripe-managed payment-method storage, accurate balance calculation, refund handling and safeguards against duplicate collection. Never store raw card details.
Keep automated balance collection disabled until separately authorized.

## Marketing and conversion
Contact capture at Step 2 is intentional (recover qualified customers who abandon at pricing).
Build the step order and contact capture placement so alternatives can be tested later without rebuilding the checkout.
Track non-PII funnel events: booking started; vehicle identified; contact step reached; contact submitted; service pricing viewed; service selected; add-ons selected; address verified; appointment selected; checkout started; deposit succeeded; booking confirmed.
Support measurement of direct bookings, abandoned-booking recovery and revenue per checkout visitor.

## Implementation safeguards
Preserve all existing business rules, saved-booking functionality, accessibility, consent architecture, analytics safeguards and backend integration contracts.
Mobile sticky summary equally focused on total and deposit. Persistent itemized summary on desktop.
Before broad implementation, produce a reviewable staging design prototype or incremental visual changes on the existing development branch.
Test every step on desktop and mobile, including backward navigation, reloads, multi-vehicle bookings and saved-progress recovery.
Do not merge, deploy to production, publish production tracking, enable live Urable writes, activate payment changes, modify customer data or incur expenses.
Proceed incrementally and provide a consolidated checkpoint for review.
