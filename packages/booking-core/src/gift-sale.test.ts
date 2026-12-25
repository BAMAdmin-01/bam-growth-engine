import { describe, expect, it } from 'vitest';
import {
  MemoryGiftLedger,
  generateGiftCode,
  isBamGiftCode,
  normalizeGiftCertificate,
  saneGiftCode,
  urableGiftSync,
} from './gift-sale';

describe('gift card sale', () => {
  it('generates unique BAM codes without ambiguous characters', () => {
    const codes = new Set<string>();
    for (let i = 0; i < 40; i += 1) {
      const code = generateGiftCode();
      expect(isBamGiftCode(code)).toBe(true);
      expect(code).not.toMatch(/[01OI]/);
      codes.add(code);
    }
    expect(codes.size).toBe(40);
  });

  it('issues a card once when the same payment is delivered twice', async () => {
    const ledger = new MemoryGiftLedger();
    const order = ledger.createOrder({
      id: 'order-1',
      amountCents: 10_000,
      buyerName: 'Ada',
      buyerEmail: 'ada@example.com',
      recipientName: 'Grace',
      recipientEmail: 'grace@example.com',
      message: 'Thank you',
      deliverOn: null,
    });
    const first = await ledger.issueFromPayment({
      eventId: 'evt_1',
      paymentIntentId: 'pi_1',
      amountCents: 10_000,
      orderId: order.id,
    });
    const second = await ledger.issueFromPayment({
      eventId: 'evt_1',
      paymentIntentId: 'pi_1',
      amountCents: 10_000,
      orderId: order.id,
    });
    const third = await ledger.issueFromPayment({
      eventId: 'evt_2',
      paymentIntentId: 'pi_1',
      amountCents: 10_000,
      orderId: order.id,
    });
    expect(first.duplicate).toBe(false);
    expect(second.duplicate).toBe(true);
    expect(third.duplicate).toBe(true);
    expect(second.card?.id).toBe(first.card?.id);
    expect(third.card?.code).toBe(first.card?.code);
    expect(ledger.listCards()).toHaveLength(1);
  });

  it('applies a partial card to the deposit first and keeps the rest for the balance', async () => {
    const ledger = new MemoryGiftLedger();
    const order = ledger.createOrder({
      id: 'order-2',
      amountCents: 10_000,
      buyerName: 'Ada',
      buyerEmail: 'ada@example.com',
      recipientName: '',
      recipientEmail: 'ada@example.com',
      message: '',
      deliverOn: null,
    });
    const issued = await ledger.issueFromPayment({
      eventId: 'evt_partial',
      paymentIntentId: 'pi_partial',
      amountCents: 10_000,
      orderId: order.id,
    });
    const code = issued.card?.code ?? '';
    const redeemed = await ledger.redeem({
      code,
      bookingId: 'booking-1',
      depositCents: 2_500,
      balanceCents: 7_500,
    });
    expect(redeemed.ok).toBe(true);
    if (!redeemed.ok) return;
    expect(redeemed.application.appliedDepositCents).toBe(2_500);
    expect(redeemed.application.reservedBalanceCents).toBe(7_500);
    expect(redeemed.application.dueNowCents).toBe(0);
    expect(redeemed.application.cardRemainingCents).toBe(0);
    const again = await ledger.redeem({
      code,
      bookingId: 'booking-1',
      depositCents: 2_500,
      balanceCents: 7_500,
    });
    expect(again.ok && again.application.cardRemainingCents).toBe(0);
  });

  it('does not let two bookings spend the same card', async () => {
    const ledger = new MemoryGiftLedger();
    const order = ledger.createOrder({
      id: 'order-3',
      amountCents: 8_000,
      buyerName: 'Ada',
      buyerEmail: 'ada@example.com',
      recipientName: '',
      recipientEmail: 'ada@example.com',
      message: '',
      deliverOn: null,
    });
    const issued = await ledger.issueFromPayment({
      eventId: 'evt_race',
      paymentIntentId: 'pi_race',
      amountCents: 8_000,
      orderId: order.id,
    });
    const code = issued.card?.code ?? '';
    const [a, b] = await Promise.all([
      ledger.redeem({ code, bookingId: 'a', depositCents: 8_000, balanceCents: 0 }),
      ledger.redeem({ code, bookingId: 'b', depositCents: 8_000, balanceCents: 0 }),
    ]);
    const applied = [a, b].map((result) =>
      result.ok ? result.application.appliedDepositCents : -1,
    );
    expect(applied.sort()).toEqual([0, 8_000]);
    expect(ledger.getCardByCode(code)?.remainingCents).toBe(0);
  });

  it('flags a non-BAM code and does not invent a balance', () => {
    expect(saneGiftCode('urable-gift-99')).toBe(true);
    const ledger = new MemoryGiftLedger();
    const flagged = ledger.flagExisting({
      code: 'urable-gift-99',
      bookingId: 'booking-9',
      depositCents: 6_725,
    });
    expect(flagged.kind).toBe('urable');
    expect(flagged.appliedDepositCents).toBe(0);
    expect(flagged.dueNowCents).toBe(6_725);
    expect(flagged.codeMask).not.toContain('urable');
    expect(flagged.flag).toBe('Existing Urable gift card - apply on final invoice in Urable');
    const sync = urableGiftSync(flagged);
    expect(sync.enabled).toBe(false);
    expect(sync.note?.code).toBe('urable-gift-99');
    expect(sync.adjustment).toBeUndefined();
  });

  it('maps a BAM redemption to a disabled Urable credit line', async () => {
    const ledger = new MemoryGiftLedger();
    const order = ledger.createOrder({
      id: 'order-4',
      amountCents: 5_000,
      buyerName: 'Ada',
      buyerEmail: 'ada@example.com',
      recipientName: '',
      recipientEmail: 'ada@example.com',
      message: '',
      deliverOn: null,
    });
    const issued = await ledger.issueFromPayment({
      eventId: 'evt_sync',
      paymentIntentId: 'pi_sync',
      amountCents: 5_000,
      orderId: order.id,
    });
    const redeemed = await ledger.redeem({
      code: issued.card?.code ?? '',
      bookingId: 'booking-sync',
      depositCents: 2_000,
      balanceCents: 3_000,
    });
    expect(redeemed.ok).toBe(true);
    if (!redeemed.ok) return;
    const sync = urableGiftSync(redeemed.application);
    expect(sync.enabled).toBe(false);
    expect(sync.adjustment).toEqual({
      type: 'credit',
      label: `Gift card ${issued.card?.code}`,
      amountCents: 5_000,
    });
  });

  it('keeps certificate details only when a personalized certificate is requested', () => {
    expect(
      normalizeGiftCertificate({
        wantsPersonalizedCertificate: false,
        occasion: 'Birthday',
        occasionOther: '',
        to: 'Grace',
        from: 'Ada',
        details: 'Print this',
      }),
    ).toEqual({
      ok: true,
      certificate: {
        wantsPersonalizedCertificate: false,
        occasion: '',
        to: '',
        from: '',
        details: '',
      },
    });
    expect(
      normalizeGiftCertificate({
        wantsPersonalizedCertificate: true,
        occasion: '',
        occasionOther: '',
        to: 'Grace',
        from: 'Ada',
        details: '',
      }),
    ).toEqual({ ok: false, error: 'occasion_required' });
    expect(
      normalizeGiftCertificate({
        wantsPersonalizedCertificate: true,
        occasion: 'Other',
        occasionOther: 'Housewarming',
        to: 'Grace',
        from: 'Ada',
        details: 'Blue envelope',
      }),
    ).toEqual({
      ok: true,
      certificate: {
        wantsPersonalizedCertificate: true,
        occasion: 'Housewarming',
        to: 'Grace',
        from: 'Ada',
        details: 'Blue envelope',
      },
    });
  });
});
