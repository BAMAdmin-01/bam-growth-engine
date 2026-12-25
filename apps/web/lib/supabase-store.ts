import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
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

export function supabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
  return url.startsWith('https://') && key.length > 20;
}

export function createSupabaseStore(): BookingStore {
  const client: SupabaseClient = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? '',
    { auth: { persistSession: false, autoRefreshToken: false } },
  );

  async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<T> {
    const { data, error } = await client.rpc(fn, args);
    if (error) throw new Error(error.message);
    return data as T;
  }

  return {
    expireHolds(nowIso) {
      return rpc('expire_elapsed_holds', { p_now: nowIso });
    },
    async listBlockingReservations(crewId, fromIso, toIso) {
      const data = await rpc<unknown>('list_blocking_reservations', {
        p_crew_id: crewId,
        p_from: fromIso,
        p_to: toIso,
      });
      return asJson<unknown[]>(data).map((item) => mapReservation(item));
    },
    async createHold(input: CreateHoldInput) {
      const result = asJson<JsonResult<{ hold: unknown }>>(
        await rpc('create_hold', {
          p_id: input.id,
          p_crew_id: input.crewId,
          p_start: input.start,
          p_end: input.end,
          p_session_id: input.sessionId,
          p_now: input.now,
          p_ttl_minutes: input.ttlMinutes,
        }),
      );
      if (!result.ok) return { ok: false, error: result.error };
      return { ok: true, hold: mapReservation(result.hold) };
    },
    async releaseHold(holdId, sessionId, nowIso) {
      return rpc<boolean>('release_hold', { p_id: holdId, p_session_id: sessionId, p_now: nowIso });
    },
    async createBooking(input: CreateBookingInput) {
      const result = asJson<JsonResult<{ booking: unknown; reused: boolean }>>(
        await rpc('create_booking', {
          p_booking_id: input.id,
          p_idempotency_key: input.idempotencyKey,
          p_payload_hash: input.payloadHash,
          p_hold_id: input.holdId,
          p_session_id: input.sessionId,
          p_now: input.now,
          p_ttl_minutes: input.ttlMinutes,
          p_first_name: input.firstName,
          p_last_name: input.lastName,
          p_email: input.email,
          p_phone: input.phone,
          p_sms_consent: input.smsConsent,
          p_sms_text_version: input.smsTextVersion,
          p_address_line1: input.addressLine1,
          p_city: input.city,
          p_zip: input.zip,
          p_access_instructions: input.accessInstructions,
          p_service_id: input.serviceId,
          p_size_class_id: input.sizeClassId,
          p_addon_ids: input.addonIds,
          p_subtotal_cents: input.subtotalCents,
          p_deposit_cents: input.depositCents,
          p_total_cents: input.totalCents,
          p_placeholder_deposit: input.placeholderDeposit,
          p_confirmation_token_hash: input.confirmationTokenHash,
        }),
      );
      if (!result.ok) return { ok: false, error: result.error };
      const vehicles = input.vehicles ?? [];
      await rpc('set_booking_vehicles', { p_id: input.id, p_vehicles: vehicles });
      return {
        ok: true,
        reused: result.reused,
        booking: { ...mapBooking(result.booking), vehicles },
      };
    },
    async recordDeposit(input: RecordDepositInput) {
      const result = asJson<JsonResult<{ payment: unknown; reused: boolean }>>(
        await rpc('record_deposit', {
          p_payment_id: input.id,
          p_booking_id: input.bookingId,
          p_idempotency_key: input.idempotencyKey,
          p_payment_intent_id: input.paymentIntentId,
          p_amount_cents: input.amountCents,
        }),
      );
      if (!result.ok) return { ok: false, error: result.error };
      const payment = asJson<PaymentRecord>(result.payment);
      return {
        ok: true,
        reused: result.reused,
        payment: { ...payment, provider: 'stripe', kind: 'deposit', setupFutureUsage: true },
      };
    },
    async ingestStripeEvent(input: IngestStripeInput) {
      return asJson(
        await rpc('ingest_stripe_event', {
          p_event_id: input.eventId,
          p_type: input.type,
          p_payment_intent_id: input.paymentIntentId,
          p_amount_cents: input.amountCents,
          p_now: input.now,
        }),
      );
    },
    async getBooking(id) {
      const data = await rpc<unknown>('get_booking', { p_id: id });
      if (!data) return null;
      return mapBooking(data);
    },
    customerEmail(customerId) {
      return rpc<string | null>('customer_email', { p_customer_id: customerId });
    },
    async listPendingOutbox() {
      const data = await rpc<unknown>('list_pending_outbox', {});
      return asJson<OutboxRecord[]>(data ?? []);
    },
    async markOutbox(idempotencyKey, status, lastError) {
      await rpc('mark_outbox', {
        p_idempotency_key: idempotencyKey,
        p_status: status,
        p_last_error: lastError,
      });
    },
    async setStripeCustomerId(customerId, stripeCustomerId) {
      await rpc('set_stripe_customer_id', {
        p_customer_id: customerId,
        p_stripe_customer_id: stripeCustomerId,
      });
    },
    getStripeCustomerId(customerId) {
      return rpc<string | null>('get_stripe_customer_id', { p_customer_id: customerId });
    },
    async confirmCoveredDeposit(bookingId) {
      const { data, error } = await client
        .from('bookings')
        .update({ status: 'confirmed' })
        .eq('id', bookingId)
        .eq('status', 'pending_payment')
        .select('reservation_id')
        .maybeSingle();
      if (error) throw new Error(error.message);
      if (!data?.reservation_id) return false;
      const reservation = await client
        .from('reservations')
        .update({ status: 'confirmed', expires_at: null })
        .eq('id', data.reservation_id);
      if (reservation.error) throw new Error(reservation.error.message);
      return true;
    },
    async addWaitlist(input) {
      const data = asJson<{ created: boolean }>(
        await rpc('add_waitlist', {
          p_id: input.id,
          p_zip: input.zip,
          p_email: input.email,
          p_now: input.now,
        }),
      );
      return { created: Boolean(data?.created) };
    },
  };
}
