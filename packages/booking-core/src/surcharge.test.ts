import { describe, expect, it, beforeEach } from 'vitest';
import {
  SURCHARGE_ABSOLUTE_MAX_BPS,
  cardSurchargeConfig,
  chargeIdempotencyKey,
  clearSurchargeAudit,
  creditCardSurchargeCents,
  fundingFromStripe,
  hasBalanceCharge,
  planOffSessionBalanceCharge,
  prepareBalanceCollection,
  readSurchargeAudit,
  recordSavedPaymentConsent,
  refundSurchargeCents,
  remainingBalanceCents,
  savedBalanceConfig,
  savedPaymentConsentTemplate,
  surchargeDisclosure,
  surchargeReceiptLine,
} from './surcharge';

const enabled = {
  ...cardSurchargeConfig,
  enabled: true,
  applyToDeposit: true,
  applyToBalance: true,
  rateBasisPoints: 200,
  costOfAcceptanceBasisPoints: 290,
};

describe('card surcharge plumbing', () => {
  beforeEach(() => clearSurchargeAudit());

  it('stays off and has no configured rate', () => {
    expect(cardSurchargeConfig.enabled).toBe(false);
    expect(cardSurchargeConfig.rateBasisPoints).toBeNull();
    expect(cardSurchargeConfig.maxRateBasisPoints).toBe(SURCHARGE_ABSOLUTE_MAX_BPS);
    expect(cardSurchargeConfig.costOfAcceptanceBasisPoints).toBeNull();
    expect(
      creditCardSurchargeCents({
        config: cardSurchargeConfig,
        funding: 'credit',
        amountCents: 50000,
        chargeType: 'deposit',
      }),
    ).toMatchObject({ cents: 0, applied: false, reason: 'flag_off' });
  });

  it('reads funding from the ConfirmationToken or PaymentMethod and skips unknown cards', () => {
    expect(
      fundingFromStripe({
        confirmationToken: { payment_method_preview: { card: { funding: 'credit' } } },
      }),
    ).toBe('credit');
    expect(
      fundingFromStripe({
        paymentMethod: { card: { funding: 'debit' } },
      }),
    ).toBe('debit');
    expect(fundingFromStripe({ paymentMethod: { card: { funding: 'prepaid' } } })).toBe('prepaid');
    expect(fundingFromStripe({})).toBe('unknown');
    expect(
      creditCardSurchargeCents({
        config: enabled,
        funding: fundingFromStripe({ paymentMethod: { card: { funding: 'unknown' } } }),
        amountCents: 10000,
        chargeType: 'deposit',
      }).reason,
    ).toBe('not_credit');
    expect(
      creditCardSurchargeCents({
        config: enabled,
        funding: 'debit',
        amountCents: 10000,
        chargeType: 'deposit',
      }).cents,
    ).toBe(0);
    expect(
      creditCardSurchargeCents({
        config: enabled,
        funding: 'prepaid',
        amountCents: 10000,
        chargeType: 'balance',
        disclosed: true,
      }).cents,
    ).toBe(0);
  });

  it('refuses a rate above 3.00% and caps a rate above the cost of acceptance', () => {
    expect(
      creditCardSurchargeCents({
        config: { ...enabled, rateBasisPoints: 350 },
        funding: 'credit',
        amountCents: 10000,
        chargeType: 'deposit',
      }),
    ).toMatchObject({ cents: 0, reason: 'rate_above_cap' });
    expect(
      creditCardSurchargeCents({
        config: { ...enabled, rateBasisPoints: 250, costOfAcceptanceBasisPoints: 200 },
        funding: 'credit',
        amountCents: 10000,
        chargeType: 'deposit',
      }),
    ).toMatchObject({ cents: 200, basisPoints: 200, reason: 'capped_to_cost' });
    expect(
      creditCardSurchargeCents({
        config: enabled,
        funding: 'credit',
        amountCents: 10000,
        chargeType: 'deposit',
      }),
    ).toMatchObject({ cents: 200, applied: true, reason: 'configured_rate' });
  });

  it('keeps the surcharge as its own receipt line and refunds it in full or pro rata', () => {
    expect(surchargeReceiptLine({ basisPoints: 200, cents: 200 })?.label).toBe(
      'Credit card surcharge (2.00%)',
    );
    expect(surchargeReceiptLine({ basisPoints: null, cents: 0 })).toBeNull();
    expect(
      refundSurchargeCents({ originalBaseCents: 10000, surchargeCents: 200, refundBaseCents: 10000 }),
    ).toBe(200);
    expect(
      refundSurchargeCents({ originalBaseCents: 10000, surchargeCents: 200, refundBaseCents: 2500 }),
    ).toBe(50);
  });

  it('does not put the deposit surcharge into the balance', () => {
    expect(
      remainingBalanceCents({ totalCents: 40000, depositReceivedCents: 10000, approvedChangeCents: 0 }),
    ).toBe(30000);
  });

  it('records the decision without card numbers', () => {
    creditCardSurchargeCents({
      config: enabled,
      funding: 'credit',
      amountCents: 10000,
      chargeType: 'deposit',
      bookingId: 'book_1',
    });
    const text = JSON.stringify(readSurchargeAudit());
    expect(text).toContain('configured_rate');
    expect(text).not.toMatch(/\b\d{13,19}\b/);
  });

  it('discloses the fee before payment and lets the customer cancel', () => {
    expect(surchargeDisclosure(cardSurchargeConfig).canCancel).toBe(true);
    expect(surchargeDisclosure(cardSurchargeConfig).text).toMatch(/stays off/i);
    expect(surchargeDisclosure(cardSurchargeConfig).text).not.toMatch(/3\.00%/);
  });
});

describe('saved balance plumbing', () => {
  it('does not collect a balance, does not use an invoice, and refuses raw cards', () => {
    expect(savedBalanceConfig.automatedBalanceCollection).toBe(false);
    expect(savedBalanceConfig.systemOfRecord).toBe('stripe');
    const plan = planOffSessionBalanceCharge({
      bookingId: 'book_1',
      existingKeys: ['bal_book_1_v1'],
    });
    expect(plan).toMatchObject({
      collect: false,
      instrument: 'off_session_payment_intent',
      invoice: false,
      reason: 'automated_balance_collection_off',
    });
    expect(plan.idempotencyKey).toBe('bal_book_1_v1');
    expect(chargeIdempotencyKey('book_1', 'deposit')).toBe('dep_book_1');
    expect(hasBalanceCharge(['bal_book_1_v1'], 'book_1')).toBe(true);
    expect(prepareBalanceCollection({ config: savedBalanceConfig }).reason).toBe(
      'automated_balance_collection_off',
    );
    expect(
      prepareBalanceCollection({ config: savedBalanceConfig, cardNumber: '4242424242424242' }).reason,
    ).toBe('raw_card_data_refused');
  });

  it('stores consent text, version, and timestamp only when accepted', () => {
    expect(savedPaymentConsentTemplate.covers).toEqual([
      'amount_or_method',
      'timing',
      'surcharge',
      'cancel_and_refund',
    ]);
    expect(savedPaymentConsentTemplate.status).toBe('pending_legal_review');
    const declined = recordSavedPaymentConsent({ accepted: false, at: '2026-12-15T00:00:00.000Z' });
    expect(declined.acceptedAt).toBeNull();
    const accepted = recordSavedPaymentConsent({ accepted: true, at: '2026-12-15T00:00:00.000Z' });
    expect(accepted.acceptedAt).toBe('2026-12-15T00:00:00.000Z');
    expect(accepted.version).toBe(savedPaymentConsentTemplate.version);
  });
});
