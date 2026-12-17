import { randomUUID } from 'node:crypto';
import { rangesOverlap } from './time';
import type {
  BookingRecord,
  BookingStore,
  CreateBookingInput,
  CreateHoldInput,
  IngestStripeInput,
  OutboxRecord,
  PaymentRecord,
  RecordDepositInput,
  ReservationRecord,
  StoreFailure,
} from './store';

interface CustomerRow {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  stripeCustomerId: string | null;
}

function isBlocking(status: ReservationRecord['status']): boolean {
  return (
    status === 'held' ||
    status === 'pending_payment' ||
    status === 'confirmed' ||
    status === 'scheduled'
  );
}

export class MemoryStore implements BookingStore {
  /** Access notes stay off the booking record so they are not returned or logged. */
  private readonly accessNotes = new Map<string, string>();
  private reservations = new Map<string, ReservationRecord>();
  private bookings = new Map<string, BookingRecord>();
  private bookingsByKey = new Map<string, string>();
  private payments = new Map<string, PaymentRecord>();
  private paymentsByKey = new Map<string, string>();
  private paymentsByIntent = new Map<string, string>();
  private webhooks = new Set<string>();
  private outbox = new Map<string, OutboxRecord>();
  private customers = new Map<string, CustomerRow>();
  private contactIndex = new Map<string, string>();
  private waitlist = new Set<string>();

  async expireHolds(nowIso: string): Promise<void> {
    const now = new Date(nowIso).getTime();
    for (const reservation of this.reservations.values()) {
      if (
        (reservation.status === 'held' || reservation.status === 'pending_payment') &&
        reservation.expiresAt &&
        new Date(reservation.expiresAt).getTime() <= now
      ) {
        reservation.status = 'expired';
      }
    }
  }

  async listBlockingReservations(
    crewId: string,
    fromIso: string,
    toIso: string,
  ): Promise<ReservationRecord[]> {
    return [...this.reservations.values()].filter(
      (reservation) =>
        reservation.crewId === crewId &&
        isBlocking(reservation.status) &&
        rangesOverlap(reservation, { start: fromIso, end: toIso }),
    );
  }

  async createHold(
    input: CreateHoldInput,
  ): Promise<{ ok: true; hold: ReservationRecord } | { ok: false; error: StoreFailure }> {
    if (new Date(input.end).getTime() <= new Date(input.start).getTime()) {
      return { ok: false, error: 'invalid_window' };
    }
    await this.expireHolds(input.now);
    for (const reservation of this.reservations.values()) {
      if (
        reservation.crewId === input.crewId &&
        isBlocking(reservation.status) &&
        rangesOverlap(reservation, input)
      ) {
        return { ok: false, error: 'overlap' };
      }
    }
    const expires = new Date(new Date(input.now).getTime() + input.ttlMinutes * 60_000);
    const hold: ReservationRecord = {
      id: input.id,
      crewId: input.crewId,
      start: new Date(input.start).toISOString(),
      end: new Date(input.end).toISOString(),
      status: 'held',
      sessionId: input.sessionId,
      expiresAt: expires.toISOString(),
      bookingId: null,
    };
    this.reservations.set(hold.id, hold);
    return { ok: true, hold };
  }

  async releaseHold(holdId: string, sessionId: string, nowIso: string): Promise<boolean> {
    const hold = this.reservations.get(holdId);
    if (!hold || hold.sessionId !== sessionId) return false;
    if (hold.status !== 'held' && hold.status !== 'pending_payment') return false;
    hold.status = 'expired';
    hold.expiresAt = nowIso;
    if (hold.bookingId) {
      const booking = this.bookings.get(hold.bookingId);
      if (booking?.status === 'pending_payment') booking.status = 'canceled';
    }
    return true;
  }

  async createBooking(
    input: CreateBookingInput,
  ): Promise<
    { ok: true; booking: BookingRecord; reused: boolean } | { ok: false; error: StoreFailure }
  > {
    const existingId = this.bookingsByKey.get(input.idempotencyKey);
    if (existingId) {
      const existing = this.bookings.get(existingId);
      if (!existing) return { ok: false, error: 'not_found' };
      if (existing.payloadHash !== input.payloadHash) {
        return { ok: false, error: 'idempotency_mismatch' };
      }
      return { ok: true, booking: existing, reused: true };
    }

    await this.expireHolds(input.now);
    const hold = this.reservations.get(input.holdId);
    if (!hold || hold.sessionId !== input.sessionId) return { ok: false, error: 'hold_missing' };
    if (hold.expiresAt && new Date(hold.expiresAt).getTime() <= new Date(input.now).getTime()) {
      hold.status = 'expired';
      return { ok: false, error: 'hold_expired' };
    }
    if (hold.status !== 'held') return { ok: false, error: 'hold_not_active' };

    const customer = this.upsertCustomer(input);
    if (!customer) return { ok: false, error: 'customer_conflict' };

    hold.status = 'pending_payment';
    hold.bookingId = input.id;
    hold.expiresAt = new Date(
      new Date(input.now).getTime() + input.ttlMinutes * 60_000,
    ).toISOString();

    const booking: BookingRecord = {
      id: input.id,
      idempotencyKey: input.idempotencyKey,
      payloadHash: input.payloadHash,
      customerId: customer.id,
      reservationId: hold.id,
      status: 'pending_payment',
      serviceId: input.serviceId,
      sizeClassId: input.sizeClassId,
      addonIds: input.addonIds,
      vehicles: input.vehicles ?? [],
      zip: input.zip,
      subtotalCents: input.subtotalCents,
      depositCents: input.depositCents,
      totalCents: input.totalCents,
      placeholderDeposit: input.placeholderDeposit,
      confirmationTokenHash: input.confirmationTokenHash,
      windowStart: hold.start,
      windowEnd: hold.end,
      depositStatus: null,
      paymentIntentId: null,
      firstTouch: input.firstTouch,
      lastTouch: input.lastTouch,
    };
    this.bookings.set(booking.id, booking);
    this.bookingsByKey.set(booking.idempotencyKey, booking.id);
    if (input.accessInstructions) this.accessNotes.set(booking.id, input.accessInstructions);
    return { ok: true, booking, reused: false };
  }

  async recordDeposit(
    input: RecordDepositInput,
  ): Promise<
    { ok: true; payment: PaymentRecord; reused: boolean } | { ok: false; error: StoreFailure }
  > {
    const booking = this.bookings.get(input.bookingId);
    if (!booking) return { ok: false, error: 'not_found' };
    const existingId = this.paymentsByKey.get(input.idempotencyKey);
    if (existingId) {
      const existing = this.payments.get(existingId);
      if (!existing) return { ok: false, error: 'not_found' };
      if (existing.amountCents !== input.amountCents || existing.bookingId !== input.bookingId) {
        return { ok: false, error: 'amount_mismatch' };
      }
      return { ok: true, payment: existing, reused: true };
    }
    const payment: PaymentRecord = {
      id: input.id,
      bookingId: input.bookingId,
      provider: 'stripe',
      paymentIntentId: input.paymentIntentId,
      idempotencyKey: input.idempotencyKey,
      kind: 'deposit',
      amountCents: input.amountCents,
      status: 'requires_payment',
      setupFutureUsage: true,
    };
    this.payments.set(payment.id, payment);
    this.paymentsByKey.set(payment.idempotencyKey, payment.id);
    this.paymentsByIntent.set(`${payment.provider}:${payment.paymentIntentId}`, payment.id);
    booking.paymentIntentId = payment.paymentIntentId;
    booking.depositStatus = payment.status;
    return { ok: true, payment, reused: false };
  }

  async ingestStripeEvent(
    input: IngestStripeInput,
  ): Promise<{ duplicate: boolean; applied: boolean; bookingId: string | null }> {
    const key = `stripe:${input.eventId}`;
    if (this.webhooks.has(key)) {
      const payment = input.paymentIntentId
        ? this.payments.get(this.paymentsByIntent.get(`stripe:${input.paymentIntentId}`) ?? '')
        : undefined;
      return { duplicate: true, applied: false, bookingId: payment?.bookingId ?? null };
    }
    this.webhooks.add(key);
    if (!input.paymentIntentId) return { duplicate: false, applied: false, bookingId: null };
    const payment = this.payments.get(
      this.paymentsByIntent.get(`stripe:${input.paymentIntentId}`) ?? '',
    );
    if (!payment) return { duplicate: false, applied: false, bookingId: null };
    const booking = this.bookings.get(payment.bookingId);
    if (!booking) return { duplicate: false, applied: false, bookingId: null };

    if (input.type === 'payment_intent.succeeded') {
      if (input.amountCents !== null && input.amountCents !== payment.amountCents) {
        return { duplicate: false, applied: false, bookingId: booking.id };
      }
      if (payment.status !== 'succeeded') {
        payment.status = 'succeeded';
        booking.status = 'confirmed';
        booking.depositStatus = 'succeeded';
        const reservation = this.reservations.get(booking.reservationId);
        if (reservation) {
          reservation.status = 'confirmed';
          reservation.expiresAt = null;
        }
        this.enqueueForBooking(booking);
      }
      return { duplicate: false, applied: true, bookingId: booking.id };
    }

    if (input.type === 'payment_intent.payment_failed') {
      payment.status = 'failed';
      booking.depositStatus = 'failed';
      return { duplicate: false, applied: true, bookingId: booking.id };
    }

    if (input.type === 'charge.refunded') {
      payment.status = 'refunded';
      booking.depositStatus = 'refunded';
      return { duplicate: false, applied: true, bookingId: booking.id };
    }

    return { duplicate: false, applied: false, bookingId: booking.id };
  }

  async getBooking(id: string): Promise<BookingRecord | null> {
    return this.bookings.get(id) ?? null;
  }

  async customerEmail(customerId: string): Promise<string | null> {
    return this.customers.get(customerId)?.email ?? null;
  }

  async listPendingOutbox(): Promise<OutboxRecord[]> {
    return [...this.outbox.values()].filter((row) => row.status === 'pending');
  }

  async markOutbox(
    idempotencyKey: string,
    status: 'done' | 'skipped' | 'dead',
    lastError: string | null,
  ): Promise<void> {
    const row = this.outbox.get(idempotencyKey);
    if (!row) return;
    row.status = status;
    row.attempts += 1;
    row.lastError = lastError;
  }

  async setStripeCustomerId(customerId: string, stripeCustomerId: string): Promise<void> {
    const customer = this.customers.get(customerId);
    if (customer && !customer.stripeCustomerId) customer.stripeCustomerId = stripeCustomerId;
  }

  async getStripeCustomerId(customerId: string): Promise<string | null> {
    return this.customers.get(customerId)?.stripeCustomerId ?? null;
  }

  async confirmCoveredDeposit(bookingId: string): Promise<boolean> {
    const booking = this.bookings.get(bookingId);
    if (!booking || booking.status !== 'pending_payment') return false;
    booking.status = 'confirmed';
    booking.depositStatus = 'covered_by_gift_card';
    const reservation = this.reservations.get(booking.reservationId);
    if (reservation) {
      reservation.status = 'confirmed';
      reservation.expiresAt = null;
    }
    return true;
  }

  async addWaitlist(input: {
    id: string;
    zip: string;
    email: string;
    now: string;
  }): Promise<{ created: boolean }> {
    const key = `${input.zip}:${input.email}`;
    if (this.waitlist.has(key)) return { created: false };
    this.waitlist.add(key);
    void input.id;
    void input.now;
    return { created: true };
  }

  private upsertCustomer(input: CreateBookingInput): CustomerRow | null {
    const emailKey = `email:${input.email}`;
    const phoneKey = `phone:${input.phone}`;
    const byEmail = this.contactIndex.get(emailKey);
    const byPhone = this.contactIndex.get(phoneKey);
    if (byEmail && byPhone && byEmail !== byPhone) return null;
    const id = byEmail ?? byPhone ?? randomUUID();
    const existing = this.customers.get(id);
    const customer: CustomerRow = existing ?? {
      id,
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      phone: input.phone,
      stripeCustomerId: null,
    };
    customer.firstName = input.firstName;
    customer.lastName = input.lastName;
    this.customers.set(id, customer);
    this.contactIndex.set(emailKey, id);
    this.contactIndex.set(phoneKey, id);
    return customer;
  }

  private enqueueForBooking(booking: BookingRecord): void {
    const rows: Array<{ topic: string; payload: Record<string, string | number | null> }> = [
      {
        topic: 'urable.create_job',
        payload: { bookingId: booking.id, customerId: booking.customerId },
      },
      {
        topic: 'ghl.upsert_contact',
        payload: { bookingId: booking.id, customerId: booking.customerId },
      },
      {
        topic: 'conversions.purchase',
        payload: {
          bookingId: booking.id,
          valueCents: booking.depositCents,
          currency: 'usd',
          eventId: booking.id,
        },
      },
    ];
    for (const row of rows) {
      const idempotencyKey = `${row.topic}:${booking.id}`;
      if (this.outbox.has(idempotencyKey)) continue;
      this.outbox.set(idempotencyKey, {
        id: randomUUID(),
        topic: row.topic,
        payload: row.payload,
        idempotencyKey,
        status: 'pending',
        attempts: 0,
        lastError: null,
      });
    }
  }
}
