import { describe, expect, it } from 'vitest';
import { hashGiftCardCode, issueGiftCard, redeemGiftCard } from './gift-cards';

describe('gift cards', () => {
  it('stores a hash, not the code, and will not redeem below zero', () => {
    const issued = issueGiftCard({
      id: 'card-1',
      code: 'bam-test-1234',
      originalCents: 5000,
      bonusCents: 0,
      paymentIntentId: 'pi_test',
    });
    expect(issued.card.codeHash).toBe(hashGiftCardCode('BAM-TEST-1234'));
    expect(issued.card.codeHash).not.toContain('bam-test');
    expect(issued.card.codeLast4).toBe('1234');
    expect(issued.ledger[0]?.paymentIntentId).toBe('pi_test');

    const first = redeemGiftCard(issued.card, 3000, 'booking-1');
    expect(first.appliedCents).toBe(3000);
    expect(first.card.remainingCents).toBe(2000);

    const second = redeemGiftCard(first.card, 9000, 'booking-2');
    expect(second.appliedCents).toBe(2000);
    expect(second.remainderDueCents).toBe(7000);
    expect(second.card.remainingCents).toBe(0);

    const third = redeemGiftCard(second.card, 100, 'booking-3');
    expect(third.appliedCents).toBe(0);
    expect(third.card.remainingCents).toBe(0);
  });
});
