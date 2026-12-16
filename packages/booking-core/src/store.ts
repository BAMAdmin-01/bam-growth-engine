import type { ClickIds } from './attribution';
import type { SizeClassId } from './quote';

export const BLOCKING_STATUSES = ['held', 'pending_payment', 'confirmed', 'scheduled'] as const;
export type BlockingStatus = (typeof BLOCKING_STATUSES)[number];

export type ReservationStatus = BlockingStatus | 'completed' | 'canceled' | 'no_show' | 'expired';

export interface ReservationRecord {
  id: string;
  crewId: string;
  start: string;
  end: string;
  status: ReservationStatus;
  sessionId: string;
  expiresAt: string | null;
  bookingId: string | null;
}

export interface BookedVehicle {
  serviceId: string;
  sizeClassId: SizeClassId;
  addonIds: string[];
  petHairReported: boolean;
  petHairDeclined: boolean;
  year?: number;
  make?: string;
  model?: string;
  trim?: string;
  /** Year, make, model, and trim in one string for the shop's Vehicle field. */
  yearMakeModelTrim?: string;
  /** The customer chose a different class than the model map. */
  sizeReview?: boolean;
  mappedSizeClassId?: SizeClassId | null;
  subtotalCents: number | null;
  discountCents: number;
  totalCents: number | null;
}

export interface BookingRecord {
  id: string;
  idempotencyKey: string;
  payloadHash: string;
  customerId: string;
  reservationId: string;
  status: 'pending_payment' | 'confirmed' | 'scheduled' | 'completed' | 'canceled' | 'no_show';
  serviceId: string;
  sizeClassId: SizeClassId;
  addonIds: string[];
  vehicles: BookedVehicle[];
  zip: string;
  subtotalCents: number | null;
  depositCents: number | null;
  totalCents: number | null;
  placeholderDeposit: boolean;
  confirmationTokenHash: string;
  windowStart: string;
  windowEnd: string;
  depositStatus: string | null;
  paymentIntentId: string | null;
  firstTouch: ClickIds | null;
  lastTouch: ClickIds | null;
}

export interface PaymentRecord {
  id: string;
  bookingId: string;
  provider: 'stripe';
  paymentIntentId: string;
  idempotencyKey: string;
  kind: 'deposit';
  amountCents: number;
  status: 'requires_payment' | 'succeeded' | 'failed' | 'refunded';
  setupFutureUsage: true;
}

export interface OutboxRecord {
  id: string;
  topic: string;
  payload: Record<string, string | number | null>;
  idempotencyKey: string;
  status: 'pending' | 'done' | 'skipped' | 'dead';
  attempts: number;
  lastError: string | null;
}

export interface CreateHoldInput {
  id: string;
  crewId: string;
  start: string;
  end: string;
  sessionId: string;
  now: string;
  ttlMinutes: number;
}

export interface CreateBookingInput {
  id: string;
  idempotencyKey: string;
  payloadHash: string;
  holdId: string;
  sessionId: string;
  now: string;
  ttlMinutes: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  smsConsent: boolean;
  smsTextVersion: string;
  addressLine1: string;
  city: string;
  zip: string;
  /** Stored for the crew. Do not log, return, or send to analytics. */
  accessInstructions: string;
  serviceId: string;
  sizeClassId: SizeClassId;
  addonIds: string[];
  vehicles?: BookedVehicle[];
  subtotalCents: number | null;
  depositCents: number | null;
  totalCents: number | null;
  placeholderDeposit: boolean;
  confirmationTokenHash: string;
  firstTouch: ClickIds | null;
  lastTouch: ClickIds | null;
}

export interface RecordDepositInput {
  id: string;
  bookingId: string;
  idempotencyKey: string;
  paymentIntentId: string;
  amountCents: number;
  now: string;
}

export interface IngestStripeInput {
  eventId: string;
  type: string;
  paymentIntentId: string | null;
  amountCents: number | null;
  now: string;
}

export type StoreFailure =
  | 'overlap'
  | 'invalid_window'
  | 'hold_missing'
  | 'hold_not_active'
  | 'hold_expired'
  | 'idempotency_mismatch'
  | 'customer_conflict'
  | 'not_found'
  | 'amount_mismatch';

export interface BookingStore {
  expireHolds(nowIso: string): Promise<void>;
  listBlockingReservations(
    crewId: string,
    fromIso: string,
    toIso: string,
  ): Promise<ReservationRecord[]>;
  createHold(
    input: CreateHoldInput,
  ): Promise<{ ok: true; hold: ReservationRecord } | { ok: false; error: StoreFailure }>;
  releaseHold(holdId: string, sessionId: string, nowIso: string): Promise<boolean>;
  createBooking(
    input: CreateBookingInput,
  ): Promise<
    { ok: true; booking: BookingRecord; reused: boolean } | { ok: false; error: StoreFailure }
  >;
  recordDeposit(
    input: RecordDepositInput,
  ): Promise<
    { ok: true; payment: PaymentRecord; reused: boolean } | { ok: false; error: StoreFailure }
  >;
  ingestStripeEvent(
    input: IngestStripeInput,
  ): Promise<{ duplicate: boolean; applied: boolean; bookingId: string | null }>;
  getBooking(id: string): Promise<BookingRecord | null>;
  customerEmail(customerId: string): Promise<string | null>;
  listPendingOutbox(): Promise<OutboxRecord[]>;
  markOutbox(
    idempotencyKey: string,
    status: 'done' | 'skipped' | 'dead',
    lastError: string | null,
  ): Promise<void>;
  setStripeCustomerId(customerId: string, stripeCustomerId: string): Promise<void>;
  getStripeCustomerId(customerId: string): Promise<string | null>;
  addWaitlist(input: {
    id: string;
    zip: string;
    email: string;
    now: string;
  }): Promise<{ created: boolean }>;
  confirmCoveredDeposit(bookingId: string): Promise<boolean>;
}
