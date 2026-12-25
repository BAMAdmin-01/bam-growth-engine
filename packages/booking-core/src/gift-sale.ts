import { randomInt, randomUUID } from 'node:crypto';
import { GIFT_OCCASIONS } from './gift-amounts';

/** No 0, O, 1, or I. */
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const BAM_CODE =
  /^BAM-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}$/;

export { GIFT_MAX_CENTS, GIFT_MIN_CENTS, GIFT_OCCASIONS, GIFT_PRESET_CENTS, giftAmountOk } from './gift-amounts';

export function normalizeGiftCode(code: string): string {
  return code.trim().toUpperCase().replace(/\s+/g, '');
}

export function isBamGiftCode(code: string): boolean {
  return BAM_CODE.test(normalizeGiftCode(code));
}

/** Basic shape only. A non-BAM code is never rejected for being unknown. */
export function saneGiftCode(code: string): boolean {
  const trimmed = code.trim();
  return (
    trimmed.length >= 4 && trimmed.length <= 48 && /^[A-Za-z0-9][A-Za-z0-9 _-]*$/.test(trimmed)
  );
}

export function maskGiftCode(code: string): string {
  const clean = normalizeGiftCode(code).replace(/-/g, '');
  const tail = clean.slice(-4);
  return `••••${tail}`;
}

export function generateGiftCode(): string {
  const block = () =>
    Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');
  return `BAM-${block()}-${block()}`;
}

export interface GiftCertificate {
  wantsPersonalizedCertificate: boolean;
  occasion: string;
  to: string;
  from: string;
  details: string;
}

export const emptyGiftCertificate: GiftCertificate = {
  wantsPersonalizedCertificate: false,
  occasion: '',
  to: '',
  from: '',
  details: '',
};

export function normalizeGiftCertificate(input: {
  wantsPersonalizedCertificate: boolean;
  occasion: string;
  occasionOther: string;
  to: string;
  from: string;
  details: string;
}): { ok: true; certificate: GiftCertificate } | { ok: false; error: 'occasion_required' } {
  if (!input.wantsPersonalizedCertificate) return { ok: true, certificate: emptyGiftCertificate };
  const occasionChoice = input.occasion.trim();
  const occasion =
    occasionChoice === 'Other' ? input.occasionOther.trim().slice(0, 80) : occasionChoice.slice(0, 80);
  if (!occasion || (occasionChoice !== 'Other' && !GIFT_OCCASIONS.includes(occasionChoice as (typeof GIFT_OCCASIONS)[number]))) {
    return { ok: false, error: 'occasion_required' };
  }
  return {
    ok: true,
    certificate: {
      wantsPersonalizedCertificate: true,
      occasion,
      to: input.to.trim().slice(0, 80),
      from: input.from.trim().slice(0, 80),
      details: input.details.trim().slice(0, 280),
    },
  };
}

export interface GiftCardRecord {
  id: string;
  code: string;
  originalCents: number;
  remainingCents: number;
  status: 'active' | 'void';
  buyerName: string;
  buyerEmail: string;
  recipientName: string;
  recipientEmail: string;
  message: string;
  deliverOn: string | null;
  certificate: GiftCertificate;
  createdAt: string;
}

export interface GiftLedgerRow {
  id: string;
  giftCardId: string;
  bookingId: string | null;
  entryType: 'issue' | 'redemption' | 'adjustment' | 'void';
  amountCents: number;
  reason: string | null;
  createdAt: string;
}

export interface GiftApplication {
  bookingId: string;
  kind: 'bam' | 'urable';
  codeMask: string;
  /** Full code kept for the Urable note. Not shown after entry. */
  storedCode: string;
  appliedDepositCents: number;
  reservedBalanceCents: number;
  cardRemainingCents: number;
  dueNowCents: number;
  flag: string | null;
}

export interface GiftOrder {
  id: string;
  amountCents: number;
  buyerName: string;
  buyerEmail: string;
  recipientName: string;
  recipientEmail: string;
  message: string;
  deliverOn: string | null;
  certificate: GiftCertificate;
  paymentIntentId: string | null;
  cardId: string | null;
  emailLogged: boolean;
}

export interface UrableGiftSync {
  enabled: false;
  adjustment?: { type: 'credit'; label: string; amountCents: number };
  note?: { flag: string; code: string };
}

export function urableGiftSync(application: GiftApplication): UrableGiftSync {
  if (application.kind === 'urable') {
    return {
      enabled: false,
      note: {
        flag: 'Existing Urable gift card - apply on final invoice in Urable',
        code: application.storedCode,
      },
    };
  }
  const amountCents = application.appliedDepositCents + application.reservedBalanceCents;
  return {
    enabled: false,
    adjustment: {
      type: 'credit',
      label: `Gift card ${application.storedCode}`,
      amountCents,
    },
  };
}

interface IssueInput {
  eventId: string;
  paymentIntentId: string;
  amountCents: number;
  orderId: string;
}

export class MemoryGiftLedger {
  private cards = new Map<string, GiftCardRecord>();
  private byCode = new Map<string, string>();
  private ledger: GiftLedgerRow[] = [];
  private orders = new Map<string, GiftOrder>();
  private byIntent = new Map<string, string>();
  private seenEvents = new Set<string>();
  private applications = new Map<string, GiftApplication>();
  private chain: Promise<unknown> = Promise.resolve();

  private lock<T>(work: () => T): Promise<T> {
    const run = this.chain.then(work, work);
    this.chain = run.then(
      () => undefined,
      () => undefined,
    );
    return run;
  }

  createOrder(
    input: Omit<GiftOrder, 'paymentIntentId' | 'cardId' | 'emailLogged' | 'certificate'> & {
      certificate?: GiftCertificate;
    },
  ): GiftOrder {
    const order: GiftOrder = {
      ...input,
      certificate: input.certificate ?? emptyGiftCertificate,
      paymentIntentId: null,
      cardId: null,
      emailLogged: false,
    };
    this.orders.set(order.id, order);
    return order;
  }

  getOrder(id: string): GiftOrder | null {
    return this.orders.get(id) ?? null;
  }

  preview(orderId: string): {
    code: string;
    amountCents: number;
    recipientName: string;
    recipientEmail: string;
    message: string;
    deliverOn: string | null;
    certificate: GiftCertificate;
  } | null {
    const order = this.orders.get(orderId);
    if (!order?.cardId) return null;
    const card = this.cards.get(order.cardId);
    if (!card) return null;
    return {
      code: card.code,
      amountCents: card.originalCents,
      recipientName: card.recipientName || card.buyerName,
      recipientEmail: card.recipientEmail || card.buyerEmail,
      message: card.message,
      deliverOn: card.deliverOn,
      certificate: card.certificate,
    };
  }

  attachIntent(orderId: string, paymentIntentId: string): void {
    const order = this.orders.get(orderId);
    if (!order) return;
    order.paymentIntentId = paymentIntentId;
    this.byIntent.set(paymentIntentId, orderId);
  }

  issueFromPayment(
    input: IssueInput,
  ): Promise<{ duplicate: boolean; card: GiftCardRecord | null }> {
    return this.lock(() => {
      if (this.seenEvents.has(input.eventId)) {
        const order = this.orders.get(input.orderId);
        const card = order?.cardId ? (this.cards.get(order.cardId) ?? null) : null;
        return { duplicate: true, card };
      }
      this.seenEvents.add(input.eventId);
      const existingOrder = this.byIntent.get(input.paymentIntentId);
      const order =
        this.orders.get(input.orderId) ??
        (existingOrder ? this.orders.get(existingOrder) : undefined);
      if (!order) return { duplicate: false, card: null };
      if (order.cardId) {
        return { duplicate: true, card: this.cards.get(order.cardId) ?? null };
      }
      if (order.amountCents !== input.amountCents) return { duplicate: false, card: null };
      let code = generateGiftCode();
      while (this.byCode.has(normalizeGiftCode(code))) code = generateGiftCode();
      const card: GiftCardRecord = {
        id: randomUUID(),
        code,
        originalCents: order.amountCents,
        remainingCents: order.amountCents,
        status: 'active',
        buyerName: order.buyerName,
        buyerEmail: order.buyerEmail,
        recipientName: order.recipientName,
        recipientEmail: order.recipientEmail,
        message: order.message,
        deliverOn: order.deliverOn,
        certificate: order.certificate,
        createdAt: new Date().toISOString(),
      };
      this.cards.set(card.id, card);
      this.byCode.set(normalizeGiftCode(code), card.id);
      this.ledger.push({
        id: randomUUID(),
        giftCardId: card.id,
        bookingId: null,
        entryType: 'issue',
        amountCents: card.originalCents,
        reason: null,
        createdAt: card.createdAt,
      });
      order.cardId = card.id;
      order.paymentIntentId = input.paymentIntentId;
      this.byIntent.set(input.paymentIntentId, order.id);
      order.emailLogged = true;
      return { duplicate: false, card };
    });
  }

  getCardByCode(code: string): GiftCardRecord | null {
    const id = this.byCode.get(normalizeGiftCode(code));
    return id ? (this.cards.get(id) ?? null) : null;
  }

  redeem(input: {
    code: string;
    bookingId: string;
    depositCents: number;
    balanceCents: number;
  }): Promise<
    | { ok: true; application: GiftApplication }
    | { ok: false; error: 'not_bam' | 'unknown' | 'void' }
  > {
    return this.lock(() => {
      const prior = this.applications.get(input.bookingId);
      if (prior?.kind === 'bam' && prior.storedCode === normalizeGiftCode(input.code)) {
        return { ok: true as const, application: prior };
      }
      if (!isBamGiftCode(input.code)) return { ok: false as const, error: 'not_bam' as const };
      const card = this.getCardByCode(input.code);
      if (!card) return { ok: false as const, error: 'unknown' as const };
      if (card.status !== 'active') return { ok: false as const, error: 'void' as const };
      const appliedDepositCents = Math.min(card.remainingCents, Math.max(0, input.depositCents));
      const afterDeposit = card.remainingCents - appliedDepositCents;
      const reservedBalanceCents = Math.min(afterDeposit, Math.max(0, input.balanceCents));
      const taken = appliedDepositCents + reservedBalanceCents;
      card.remainingCents -= taken;
      if (taken > 0) {
        this.ledger.push({
          id: randomUUID(),
          giftCardId: card.id,
          bookingId: input.bookingId,
          entryType: 'redemption',
          amountCents: -taken,
          reason: null,
          createdAt: new Date().toISOString(),
        });
      }
      const application: GiftApplication = {
        bookingId: input.bookingId,
        kind: 'bam',
        codeMask: maskGiftCode(card.code),
        storedCode: card.code,
        appliedDepositCents,
        reservedBalanceCents,
        cardRemainingCents: card.remainingCents,
        dueNowCents: Math.max(0, input.depositCents - appliedDepositCents),
        flag: null,
      };
      this.applications.set(input.bookingId, application);
      return { ok: true as const, application };
    });
  }

  flagExisting(input: { code: string; bookingId: string; depositCents: number }): GiftApplication {
    const application: GiftApplication = {
      bookingId: input.bookingId,
      kind: 'urable',
      codeMask: maskGiftCode(input.code),
      storedCode: input.code.trim(),
      appliedDepositCents: 0,
      reservedBalanceCents: 0,
      cardRemainingCents: 0,
      dueNowCents: input.depositCents,
      flag: 'Existing Urable gift card - apply on final invoice in Urable',
    };
    this.applications.set(input.bookingId, application);
    return application;
  }

  applicationFor(bookingId: string): GiftApplication | null {
    return this.applications.get(bookingId) ?? null;
  }

  listCards(): Array<Omit<GiftCardRecord, 'code'> & { codeLast4: string }> {
    return [...this.cards.values()].map((card) => {
      const { code, ...rest } = card;
      return { ...rest, codeLast4: code.slice(-4) };
    });
  }

  ledgerFor(cardId: string): GiftLedgerRow[] {
    return this.ledger.filter((row) => row.giftCardId === cardId);
  }

  adjust(
    cardId: string,
    deltaCents: number,
    reason: string,
  ): { ok: true } | { ok: false; error: string } {
    const trimmed = reason.trim();
    if (!trimmed) return { ok: false, error: 'reason_required' };
    const card = this.cards.get(cardId);
    if (!card || card.status !== 'active') return { ok: false, error: 'not_found' };
    const next = card.remainingCents + deltaCents;
    if (!Number.isInteger(deltaCents) || deltaCents === 0 || next < 0) {
      return { ok: false, error: 'invalid_amount' };
    }
    card.remainingCents = next;
    if (next > card.originalCents) card.originalCents = next;
    this.ledger.push({
      id: randomUUID(),
      giftCardId: card.id,
      bookingId: null,
      entryType: 'adjustment',
      amountCents: deltaCents,
      reason: trimmed,
      createdAt: new Date().toISOString(),
    });
    return { ok: true };
  }

  voidCard(cardId: string, reason: string): { ok: true } | { ok: false; error: string } {
    const trimmed = reason.trim();
    if (!trimmed) return { ok: false, error: 'reason_required' };
    const card = this.cards.get(cardId);
    if (!card || card.status === 'void') return { ok: false, error: 'not_found' };
    card.status = 'void';
    this.ledger.push({
      id: randomUUID(),
      giftCardId: card.id,
      bookingId: null,
      entryType: 'void',
      amountCents: -card.remainingCents || -1,
      reason: trimmed,
      createdAt: new Date().toISOString(),
    });
    card.remainingCents = 0;
    return { ok: true };
  }
}

const globalLedger = globalThis as { __bamGiftLedger?: MemoryGiftLedger };

export function getGiftLedger(): MemoryGiftLedger {
  globalLedger.__bamGiftLedger ??= new MemoryGiftLedger();
  return globalLedger.__bamGiftLedger;
}
