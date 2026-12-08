import { createHash } from 'node:crypto';
import { assertCents } from './money';

export type GiftLedgerType = 'issue' | 'bonus' | 'redemption' | 'refund';

export interface GiftCard {
  id: string;
  codeHash: string;
  codeLast4: string;
  originalCents: number;
  remainingCents: number;
  status: 'active' | 'void' | 'expired';
}

export interface GiftLedgerEntry {
  giftCardId: string;
  entryType: GiftLedgerType;
  amountCents: number;
  bookingId: string | null;
  paymentIntentId: string | null;
}

export function hashGiftCardCode(code: string): string {
  return createHash('sha256').update(code.trim().toUpperCase()).digest('hex');
}

export function issueGiftCard(input: {
  id: string;
  code: string;
  originalCents: number;
  bonusCents?: number;
  paymentIntentId: string | null;
}): { card: GiftCard; ledger: GiftLedgerEntry[] } {
  const originalCents = assertCents(input.originalCents, 'gift card');
  const bonusCents = assertCents(input.bonusCents ?? 0, 'bonus');
  const card: GiftCard = {
    id: input.id,
    codeHash: hashGiftCardCode(input.code),
    codeLast4: input.code.trim().slice(-4),
    originalCents: originalCents + bonusCents,
    remainingCents: originalCents + bonusCents,
    status: 'active',
  };
  const ledger: GiftLedgerEntry[] = [
    {
      giftCardId: card.id,
      entryType: 'issue',
      amountCents: originalCents,
      bookingId: null,
      paymentIntentId: input.paymentIntentId,
    },
  ];
  if (bonusCents > 0) {
    ledger.push({
      giftCardId: card.id,
      entryType: 'bonus',
      amountCents: bonusCents,
      bookingId: null,
      paymentIntentId: null,
    });
  }
  return { card, ledger };
}

/**
 * Apply a card before any card charge. Concurrent callers must hold a row lock.
 * The balance never goes below zero.
 */
export function redeemGiftCard(
  card: GiftCard,
  amountDueCents: number,
  bookingId: string,
): {
  card: GiftCard;
  entry: GiftLedgerEntry | null;
  appliedCents: number;
  remainderDueCents: number;
} {
  const due = assertCents(amountDueCents, 'amount due');
  if (card.status !== 'active') {
    return { card, entry: null, appliedCents: 0, remainderDueCents: due };
  }
  const appliedCents = Math.min(card.remainingCents, due);
  if (appliedCents === 0) {
    return { card, entry: null, appliedCents: 0, remainderDueCents: due };
  }
  const next: GiftCard = { ...card, remainingCents: card.remainingCents - appliedCents };
  if (next.remainingCents < 0) {
    throw new Error('gift card balance cannot go negative');
  }
  return {
    card: next,
    appliedCents,
    remainderDueCents: due - appliedCents,
    entry: {
      giftCardId: card.id,
      entryType: 'redemption',
      amountCents: -appliedCents,
      bookingId,
      paymentIntentId: null,
    },
  };
}
