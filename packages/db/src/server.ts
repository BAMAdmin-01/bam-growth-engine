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
} from '@bam/booking-core';
import pg from 'pg';

const { Pool } = pg;
export type PgPool = pg.Pool;

type JsonResult<T> = ({ ok: true } & T) | { ok: false; error: StoreFailure };

function asJson<T>(value: unknown): T {
  if (typeof value === 'string') return JSON.parse(value) as T;
  return value as T;
}

function iso(value: string | null | undefined): string | null {
  if (!value) return null;
  return new Date(value).toISOString();
}

function mapReservation(value: unknown): ReservationRecord {
  const row = asJson<ReservationRecord>(value);
  return {
    ...row,
    start: iso(row.start) ?? row.start,
    end: iso(row.end) ?? row.end,
    expiresAt: iso(row.expiresAt),
  };
}

function mapBooking(value: unknown): BookingRecord {
  const row = asJson<BookingRecord>(value);
  return {
    ...row,
    addonIds: row.addonIds ?? [],
    vehicles: row.vehicles ?? [],
    windowStart: iso(row.windowStart) ?? row.windowStart,
    windowEnd: iso(row.windowEnd) ?? row.windowEnd,
    depositStatus: row.depositStatus ?? null,
    paymentIntentId: row.paymentIntentId ?? null,
    firstTouch: row.firstTouch ?? null,
    lastTouch: row.lastTouch ?? null,
  };
}

function mapPayment(value: unknown): PaymentRecord {
  const row = asJson<PaymentRecord>(value);
  return { ...row, provider: 'stripe', kind: 'deposit', setupFutureUsage: true };
}

export function createPgStore(pool: PgPool): BookingStore {
  const one = async <T>(sql: string, params: unknown[]): Promise<T> => {
    const result = await pool.query(sql, params);
    return result.rows[0] as T;
  };

  return {
    async expireHolds(nowIso) {
      await pool.query('SELECT expire_elapsed_holds($1::timestamptz)', [nowIso]);
    },
    async listBlockingReservations(crewId, fromIso, toIso) {
      const row = await one<{ list_blocking_reservations: unknown }>(
        'SELECT list_blocking_reservations($1::uuid, $2::timestamptz, $3::timestamptz)',
        [crewId, fromIso, toIso],
      );
      const list = asJson<unknown[]>(row.list_blocking_reservations);
      return list.map((item) => mapReservation(item));
    },
    async createHold(input: CreateHoldInput) {
      const row = await one<{ create_hold: unknown }>(
        'SELECT create_hold($1::uuid, $2::uuid, $3::timestamptz, $4::timestamptz, $5, $6::timestamptz, $7)',
        [
          input.id,
          input.crewId,
          input.start,
          input.end,
          input.sessionId,
          input.now,
          input.ttlMinutes,
        ],
      );
      const result = asJson<JsonResult<{ hold: unknown }>>(row.create_hold);
      if (!result.ok) return { ok: false, error: result.error };
      return { ok: true, hold: mapReservation(result.hold) };
    },
    async releaseHold(holdId, sessionId, nowIso) {
      const row = await one<{ release_hold: boolean }>(
        'SELECT release_hold($1::uuid, $2, $3::timestamptz)',
        [holdId, sessionId, nowIso],
      );
      return row.release_hold;
    },
    async createBooking(input: CreateBookingInput) {
      const row = await one<{ create_booking: unknown }>(
        `SELECT create_booking(
          $1::uuid, $2, $3, $4::uuid, $5, $6::timestamptz, $7,
          $8, $9, $10, $11, $12, $13, $14, $15, $16,
          $17::uuid, $18, $19::jsonb, $20, $21, $22, $23, $24
        )`,
        [
          input.id,
          input.idempotencyKey,
          input.payloadHash,
          input.holdId,
          input.sessionId,
          input.now,
          input.ttlMinutes,
          input.firstName,
          input.lastName,
          input.email,
          input.phone,
          input.smsConsent,
          input.smsTextVersion,
          input.addressLine1,
          input.city,
          input.zip,
          input.serviceId,
          input.sizeClassId,
          JSON.stringify(input.addonIds),
          input.subtotalCents,
          input.depositCents,
          input.totalCents,
          input.placeholderDeposit,
          input.confirmationTokenHash,
        ],
      );
      const result = asJson<JsonResult<{ booking: unknown; reused: boolean }>>(row.create_booking);
      if (!result.ok) return { ok: false, error: result.error };
      const vehicles = input.vehicles ?? [];
      await pool.query('SELECT set_booking_vehicles($1::uuid, $2::jsonb)', [
        input.id,
        JSON.stringify(vehicles),
      ]);
      return {
        ok: true,
        reused: result.reused,
        booking: { ...mapBooking(result.booking), vehicles },
      };
    },
    async recordDeposit(input: RecordDepositInput) {
      const row = await one<{ record_deposit: unknown }>(
        'SELECT record_deposit($1::uuid, $2::uuid, $3, $4, $5)',
        [input.id, input.bookingId, input.idempotencyKey, input.paymentIntentId, input.amountCents],
      );
      const result = asJson<JsonResult<{ payment: unknown; reused: boolean }>>(row.record_deposit);
      if (!result.ok) return { ok: false, error: result.error };
      return { ok: true, reused: result.reused, payment: mapPayment(result.payment) };
    },
    async ingestStripeEvent(input: IngestStripeInput) {
      const row = await one<{ ingest_stripe_event: unknown }>(
        'SELECT ingest_stripe_event($1, $2, $3, $4, $5::timestamptz)',
        [input.eventId, input.type, input.paymentIntentId, input.amountCents, input.now],
      );
      const result = asJson<{ duplicate: boolean; applied: boolean; bookingId: string | null }>(
        row.ingest_stripe_event,
      );
      return result;
    },
    async getBooking(id) {
      const row = await one<{ get_booking: unknown }>('SELECT get_booking($1::uuid)', [id]);
      if (!row.get_booking) return null;
      return mapBooking(row.get_booking);
    },
    async customerEmail(customerId) {
      const row = await one<{ customer_email: string | null }>('SELECT customer_email($1::uuid)', [
        customerId,
      ]);
      return row.customer_email;
    },
    async listPendingOutbox() {
      const row = await one<{ list_pending_outbox: unknown }>('SELECT list_pending_outbox()', []);
      return asJson<OutboxRecord[]>(row.list_pending_outbox).map((item) => ({
        ...item,
        payload: item.payload ?? {},
        lastError: item.lastError ?? null,
      }));
    },
    async markOutbox(idempotencyKey, status, lastError) {
      await pool.query('SELECT mark_outbox($1, $2, $3)', [idempotencyKey, status, lastError]);
    },
    async setStripeCustomerId(customerId, stripeCustomerId) {
      await pool.query('SELECT set_stripe_customer_id($1::uuid, $2)', [
        customerId,
        stripeCustomerId,
      ]);
    },
    async getStripeCustomerId(customerId) {
      const row = await one<{ get_stripe_customer_id: string | null }>(
        'SELECT get_stripe_customer_id($1::uuid)',
        [customerId],
      );
      return row.get_stripe_customer_id;
    },
    async confirmCoveredDeposit(bookingId) {
      const row = await pool.query(
        `WITH updated AS (
           UPDATE bookings SET status = 'confirmed'
           WHERE id = $1::uuid AND status = 'pending_payment'
           RETURNING reservation_id
         )
         UPDATE reservations AS reservation
         SET status = 'confirmed', expires_at = NULL
         FROM updated
         WHERE reservation.id = updated.reservation_id
         RETURNING true AS ok`,
        [bookingId],
      );
      return row.rowCount === 1;
    },
    async addWaitlist(input) {
      const row = await one<{ add_waitlist: { created: boolean } }>(
        'SELECT add_waitlist($1::uuid, $2, $3, $4::timestamptz)',
        [input.id, input.zip, input.email, input.now],
      );
      const result = asJson<{ created: boolean }>(row.add_waitlist);
      return { created: result.created };
    },
  };
}

export function createPool(connectionString: string): PgPool {
  return new Pool({ connectionString, max: 4 });
}

export { Pool };
