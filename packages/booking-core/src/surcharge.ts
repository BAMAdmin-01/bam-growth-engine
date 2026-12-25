/**
 * Credit-card surcharge and saved-balance plumbing.
 * Both stay off, and the checkout does not import this module.
 * Nothing here calls Stripe or stores a card number.
 * The 3.00% figure is a hard ceiling, not a rate BAM has chosen.
 */

export type CardFunding = 'credit' | 'debit' | 'prepaid' | 'unknown';
export type ChargeType = 'deposit' | 'balance';

/** Visa's US cap. A configured rate above this is refused. It is not the rate. */
export const SURCHARGE_ABSOLUTE_MAX_BPS = 300;

export interface CardSurchargeConfig {
  /** Master switch. Off until Bailey approves a rate and the legal review. */
  enabled: boolean;
  applyToDeposit: boolean;
  applyToBalance: boolean;
  /** Null until a rate is chosen. Never a stand-in for the 3% ceiling. */
  rateBasisPoints: number | null;
  /** Cannot exceed SURCHARGE_ABSOLUTE_MAX_BPS. */
  maxRateBasisPoints: number;
  /** BAM's measured cost. Null until it is known. A surcharge cannot exceed it. */
  costOfAcceptanceBasisPoints: number | null;
  /** Optional per-transaction cent cap. Null means no extra cent cap. */
  capCents: number | null;
  /** A balance surcharge requires the disclosure captured at booking. */
  balanceRequiresPriorDisclosure: boolean;
}

export const cardSurchargeConfig: CardSurchargeConfig = {
  enabled: false,
  applyToDeposit: false,
  applyToBalance: false,
  rateBasisPoints: null,
  maxRateBasisPoints: SURCHARGE_ABSOLUTE_MAX_BPS,
  costOfAcceptanceBasisPoints: null,
  capCents: null,
  balanceRequiresPriorDisclosure: true,
};

export interface SavedBalanceConfig {
  /** Off. A future balance charge is an off-session PaymentIntent, never a Stripe Invoice. */
  automatedBalanceCollection: boolean;
  savedPaymentMethodRequired: boolean;
  authorizationStatus: 'pending_legal_review';
  /** Stripe holds the card. This app does not. */
  systemOfRecord: 'stripe';
}

export const savedBalanceConfig: SavedBalanceConfig = {
  automatedBalanceCollection: false,
  savedPaymentMethodRequired: false,
  authorizationStatus: 'pending_legal_review',
  systemOfRecord: 'stripe',
};

export const savedPaymentConsentTemplate = {
  version: '2026-12-15-pending-legal-review',
  status: 'pending_legal_review' as const,
  covers: ['amount_or_method', 'timing', 'surcharge', 'cancel_and_refund'] as const,
  text: 'Pending legal review. This text would authorize BAM to save a payment method with Stripe and to charge the remaining balance after the service, including how that amount is calculated, when it is charged, any later credit-card surcharge, and the cancellation and refund terms. It is not in effect.',
};

export interface SurchargeAuditEntry {
  at: string;
  kind: 'funding_decision' | 'calculation' | 'refund' | 'disclosure' | 'balance_plan';
  chargeType: ChargeType | null;
  funding: CardFunding | null;
  reason: string;
  bookingId: string | null;
  basisPoints: number | null;
  amountCents: number | null;
  surchargeCents: number | null;
}

const auditLog: SurchargeAuditEntry[] = [];

export function readSurchargeAudit(): readonly SurchargeAuditEntry[] {
  return auditLog;
}

export function clearSurchargeAudit(): void {
  auditLog.length = 0;
}

function remember(entry: SurchargeAuditEntry): SurchargeAuditEntry {
  const text = JSON.stringify(entry);
  if (/\b\d{13,19}\b/.test(text)) {
    throw new Error('surcharge audit refused raw card data');
  }
  auditLog.push(entry);
  return entry;
}

/** ConfirmationToken preview first, then the PaymentMethod. Anything else is not surchargeable. */
export function fundingFromStripe(input: {
  confirmationToken?: {
    payment_method_preview?: { card?: { funding?: string | null } | null } | null;
  } | null;
  paymentMethod?: { card?: { funding?: string | null } | null } | null;
}): CardFunding {
  const raw =
    input.confirmationToken?.payment_method_preview?.card?.funding ??
    input.paymentMethod?.card?.funding ??
    'unknown';
  if (raw === 'credit' || raw === 'debit' || raw === 'prepaid') return raw;
  return 'unknown';
}

export function appliedSurchargeBasisPoints(config: CardSurchargeConfig): {
  basisPoints: number | null;
  reason: string;
} {
  if (config.rateBasisPoints === null) return { basisPoints: null, reason: 'rate_not_configured' };
  const ceiling = Math.min(config.maxRateBasisPoints, SURCHARGE_ABSOLUTE_MAX_BPS);
  if (config.rateBasisPoints > ceiling) return { basisPoints: null, reason: 'rate_above_cap' };
  if (config.costOfAcceptanceBasisPoints === null) {
    return { basisPoints: null, reason: 'cost_not_configured' };
  }
  if (config.rateBasisPoints > config.costOfAcceptanceBasisPoints) {
    return { basisPoints: config.costOfAcceptanceBasisPoints, reason: 'capped_to_cost' };
  }
  return { basisPoints: config.rateBasisPoints, reason: 'configured_rate' };
}

export function creditCardSurchargeCents(input: {
  config: CardSurchargeConfig;
  funding: CardFunding;
  amountCents: number;
  chargeType: ChargeType;
  disclosed?: boolean;
  bookingId?: string | null;
  at?: string;
}): { cents: number; applied: boolean; reason: string; basisPoints: number | null } {
  const at = input.at ?? new Date(0).toISOString();
  const refuse = (reason: string, basisPoints: number | null = null) => {
    remember({
      at,
      kind: 'funding_decision',
      chargeType: input.chargeType,
      funding: input.funding,
      reason,
      bookingId: input.bookingId ?? null,
      basisPoints,
      amountCents: input.amountCents,
      surchargeCents: 0,
    });
    return { cents: 0, applied: false, reason, basisPoints };
  };

  if (!input.config.enabled) return refuse('flag_off');
  if (input.chargeType === 'deposit' && !input.config.applyToDeposit) return refuse('apply_off');
  if (input.chargeType === 'balance' && !input.config.applyToBalance) return refuse('apply_off');
  if (input.funding !== 'credit') return refuse('not_credit');
  if (
    input.chargeType === 'balance' &&
    input.config.balanceRequiresPriorDisclosure &&
    input.disclosed !== true
  ) {
    return refuse('disclosure_required');
  }

  const rate = appliedSurchargeBasisPoints(input.config);
  if (rate.basisPoints === null) return refuse(rate.reason);
  let cents = Math.round((input.amountCents * rate.basisPoints) / 10000);
  if (input.config.capCents !== null) cents = Math.min(cents, input.config.capCents);
  if (cents < 0) cents = 0;
  remember({
    at,
    kind: 'calculation',
    chargeType: input.chargeType,
    funding: input.funding,
    reason: rate.reason,
    bookingId: input.bookingId ?? null,
    basisPoints: rate.basisPoints,
    amountCents: input.amountCents,
    surchargeCents: cents,
  });
  return { cents, applied: cents > 0, reason: rate.reason, basisPoints: rate.basisPoints };
}

/** Full refund returns the whole surcharge. A partial refund returns the same share. */
export function refundSurchargeCents(input: {
  originalBaseCents: number;
  surchargeCents: number;
  refundBaseCents: number;
  bookingId?: string | null;
  at?: string;
}): number {
  let refunded = 0;
  if (input.surchargeCents > 0 && input.originalBaseCents > 0 && input.refundBaseCents > 0) {
    refunded =
      input.refundBaseCents >= input.originalBaseCents
        ? input.surchargeCents
        : Math.min(
            input.surchargeCents,
            Math.round((input.surchargeCents * input.refundBaseCents) / input.originalBaseCents),
          );
  }
  remember({
    at: input.at ?? new Date(0).toISOString(),
    kind: 'refund',
    chargeType: null,
    funding: null,
    reason: refunded === input.surchargeCents ? 'full_surcharge_refund' : 'pro_rata_surcharge_refund',
    bookingId: input.bookingId ?? null,
    basisPoints: null,
    amountCents: input.refundBaseCents,
    surchargeCents: refunded,
  });
  return refunded;
}

export function surchargeReceiptLine(input: {
  basisPoints: number | null;
  cents: number;
}): { label: string; cents: number } | null {
  if (input.cents <= 0 || input.basisPoints === null) return null;
  const percent = (input.basisPoints / 100).toFixed(2);
  return { label: `Credit card surcharge (${percent}%)`, cents: input.cents };
}

/** The balance never includes a deposit surcharge. */
export function remainingBalanceCents(input: {
  totalCents: number;
  depositReceivedCents: number;
  approvedChangeCents?: number;
}): number {
  return Math.max(
    0,
    input.totalCents - input.depositReceivedCents + (input.approvedChangeCents ?? 0),
  );
}

export function surchargeDisclosure(config: CardSurchargeConfig): {
  text: string;
  canCancel: true;
} {
  if (!config.enabled) {
    return {
      text: 'No credit card surcharge is added. Debit and prepaid cards are never surcharged. This fee stays off until it is approved. You can go back before paying.',
      canCancel: true,
    };
  }
  const rate = appliedSurchargeBasisPoints(config);
  if (rate.basisPoints === null) {
    return {
      text: 'No credit card surcharge is added. A rate is not configured. You can go back before paying.',
      canCancel: true,
    };
  }
  const percent = (rate.basisPoints / 100).toFixed(2);
  return {
    text: `Credit card payments carry a ${percent}% surcharge, charged by BAM Mobile Detailing. It applies only to credit cards, never to debit or prepaid cards. You can go back and cancel before paying.`,
    canCancel: true,
  };
}

/** Deposit keeps the existing dep_ key. Balance uses its own key per attempt. */
export function chargeIdempotencyKey(
  bookingId: string,
  chargeType: ChargeType,
  attempt = 1,
): string {
  if (chargeType === 'deposit') return `dep_${bookingId}`;
  return `bal_${bookingId}_v${attempt}`;
}

export function hasBalanceCharge(existingKeys: readonly string[], bookingId: string): boolean {
  const prefix = `bal_${bookingId}_`;
  return existingKeys.some((key) => key.startsWith(prefix));
}

export function planOffSessionBalanceCharge(input: {
  bookingId: string;
  attempt?: number;
  config?: SavedBalanceConfig;
  existingKeys?: readonly string[];
}): {
  collect: false;
  instrument: 'off_session_payment_intent';
  invoice: false;
  idempotencyKey: string;
  reason: string;
} {
  const config = input.config ?? savedBalanceConfig;
  const attempt = input.attempt ?? 1;
  const idempotencyKey = chargeIdempotencyKey(input.bookingId, 'balance', attempt);
  const duplicate = hasBalanceCharge(input.existingKeys ?? [], input.bookingId);
  const reason = !config.automatedBalanceCollection
    ? 'automated_balance_collection_off'
    : duplicate
      ? 'duplicate_balance_charge'
      : 'not_authorized';
  remember({
    at: new Date(0).toISOString(),
    kind: 'balance_plan',
    chargeType: 'balance',
    funding: null,
    reason,
    bookingId: input.bookingId,
    basisPoints: null,
    amountCents: null,
    surchargeCents: null,
  });
  return {
    collect: false,
    instrument: 'off_session_payment_intent',
    invoice: false,
    idempotencyKey,
    reason,
  };
}

export function recordSavedPaymentConsent(input: {
  accepted: boolean;
  at: string | null;
}): {
  version: string;
  status: 'pending_legal_review';
  accepted: boolean;
  acceptedAt: string | null;
  text: string;
  covers: readonly string[];
} {
  return {
    version: savedPaymentConsentTemplate.version,
    status: savedPaymentConsentTemplate.status,
    accepted: input.accepted,
    acceptedAt: input.accepted ? input.at : null,
    text: savedPaymentConsentTemplate.text,
    covers: savedPaymentConsentTemplate.covers,
  };
}

/** No balance is collected while the flag is off. Raw card data is never accepted. */
export function prepareBalanceCollection(input: {
  config: SavedBalanceConfig;
  cardNumber?: string;
}): { enabled: false; reason: string } {
  if (input.cardNumber) return { enabled: false, reason: 'raw_card_data_refused' };
  if (!input.config.automatedBalanceCollection) {
    return { enabled: false, reason: 'automated_balance_collection_off' };
  }
  return { enabled: false, reason: 'not_authorized' };
}
