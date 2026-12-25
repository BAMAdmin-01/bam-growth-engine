import { randomUUID } from 'node:crypto';
import type { BookingStore } from './store';

export interface ContractResult {
  name: string;
  ok: boolean;
  detail?: string;
}

async function holdPair(store: BookingStore, now: string, sessionId: string) {
  const start = '2026-12-10T13:00:00.000Z';
  const end = '2026-12-10T15:00:00.000Z';
  const first = await store.createHold({
    id: randomUUID(),
    crewId: CREW,
    start,
    end,
    sessionId,
    now,
    ttlMinutes: 10,
  });
  return { start, end, first };
}

const CREW = '11111111-1111-4111-8111-111111111111';

function bookingInput(
  storeHoldId: string,
  sessionId: string,
  now: string,
  key: string,
  email = 'guest@example.com',
): Parameters<BookingStore['createBooking']>[0] {
  return {
    id: randomUUID(),
    idempotencyKey: key,
    payloadHash: `hash-${key}`,
    holdId: storeHoldId,
    sessionId,
    now,
    ttlMinutes: 10,
    firstName: 'Ada',
    lastName: 'Guest',
    email,
    phone: '8595550100',
    smsConsent: true,
    smsTextVersion: 'sms-v0-unreviewed',
    addressLine1: '1 Driveway Lane',
    city: 'Lexington',
    accessInstructions: '',
    zip: '40502',
    serviceId: '20000000-0000-4000-8000-000000000001',
    sizeClassId: 'car',
    addonIds: [],
    subtotalCents: null,
    depositCents: 100,
    totalCents: null,
    placeholderDeposit: true,
    confirmationTokenHash: 'hash',
    firstTouch: null,
    lastTouch: null,
  };
}

/** Invariants shared by the in-memory store and Postgres. */
export async function assertStoreInvariants(store: BookingStore): Promise<void> {
  const now = '2026-12-08T15:00:00.000Z';
  const sessionA = 'session-a';
  const sessionB = 'session-b';

  const { start, end, first } = await holdPair(store, now, sessionA);
  if (!first.ok) throw new Error(`first hold failed: ${first.error}`);

  const overlap = await store.createHold({
    id: randomUUID(),
    crewId: CREW,
    start,
    end,
    sessionId: sessionB,
    now,
    ttlMinutes: 10,
  });
  if (overlap.ok || overlap.error !== 'overlap') {
    throw new Error('overlapping hold was accepted');
  }

  const other = await store.createHold({
    id: randomUUID(),
    crewId: CREW,
    start: '2026-12-10T15:00:00.000Z',
    end: '2026-12-10T17:00:00.000Z',
    sessionId: sessionB,
    now,
    ttlMinutes: 10,
  });
  if (!other.ok) throw new Error('adjacent window should be free');

  const key = randomUUID();
  const created = await store.createBooking(bookingInput(first.hold.id, sessionA, now, key));
  if (!created.ok) throw new Error(`booking failed: ${created.error}`);
  const again = await store.createBooking({
    ...bookingInput(first.hold.id, sessionA, now, key),
    id: randomUUID(),
  });
  if (!again.ok || !again.reused || again.booking.id !== created.booking.id) {
    throw new Error('idempotent retry created a second booking');
  }
  const clash = await store.createBooking({
    ...bookingInput(first.hold.id, sessionA, now, key),
    payloadHash: 'different',
  });
  if (clash.ok || clash.error !== 'idempotency_mismatch') {
    throw new Error('idempotency key accepted a different payload');
  }

  const blocked = await store.createHold({
    id: randomUUID(),
    crewId: CREW,
    start,
    end,
    sessionId: sessionB,
    now,
    ttlMinutes: 10,
  });
  if (blocked.ok) throw new Error('pending payment hold did not block the window');

  const depositKey = `dep_${created.booking.id}`;
  const pay = await store.recordDeposit({
    id: randomUUID(),
    bookingId: created.booking.id,
    idempotencyKey: depositKey,
    paymentIntentId: 'pi_contract_1',
    amountCents: 100,
    now,
  });
  if (!pay.ok) throw new Error('deposit failed');
  const payAgain = await store.recordDeposit({
    id: randomUUID(),
    bookingId: created.booking.id,
    idempotencyKey: depositKey,
    paymentIntentId: 'pi_contract_1',
    amountCents: 100,
    now,
  });
  if (!payAgain.ok || !payAgain.reused || payAgain.payment.id !== pay.payment.id) {
    throw new Error('deposit idempotency key created a second payment');
  }
  const wrongAmount = await store.recordDeposit({
    id: randomUUID(),
    bookingId: created.booking.id,
    idempotencyKey: depositKey,
    paymentIntentId: 'pi_contract_1',
    amountCents: 200,
    now,
  });
  if (wrongAmount.ok || wrongAmount.error !== 'amount_mismatch') {
    throw new Error('same idempotency key accepted a different amount');
  }

  const event = {
    eventId: 'evt_contract_1',
    type: 'payment_intent.succeeded',
    paymentIntentId: 'pi_contract_1',
    amountCents: 100,
    now,
  };
  const applied = await store.ingestStripeEvent(event);
  const duplicate = await store.ingestStripeEvent(event);
  if (!applied.applied || applied.duplicate) throw new Error('webhook was not applied');
  if (!duplicate.duplicate) throw new Error('webhook was applied twice');
  const confirmed = await store.getBooking(created.booking.id);
  if (confirmed?.status !== 'confirmed') throw new Error('booking was not confirmed');
  const pending = await store.listPendingOutbox();
  const topics = pending.map((row) => row.topic).sort();
  if (topics.join(',') !== 'conversions.purchase,ghl.upsert_contact,urable.create_job') {
    throw new Error(`unexpected outbox: ${topics.join(',')}`);
  }
  for (const row of pending) {
    const payload = JSON.stringify(row.payload);
    if (payload.includes('@') || payload.includes('8595550100')) {
      throw new Error('outbox payload leaked contact details');
    }
  }
  await store.ingestStripeEvent({ ...event, eventId: 'evt_contract_1' });
  const still = await store.listPendingOutbox();
  if (still.length !== 3) throw new Error('duplicate webhook enqueued more work');

  const later = '2026-12-08T15:11:00.000Z';
  const expiring = await store.createHold({
    id: randomUUID(),
    crewId: CREW,
    start: '2026-12-11T13:00:00.000Z',
    end: '2026-12-11T15:00:00.000Z',
    sessionId: sessionA,
    now,
    ttlMinutes: 10,
  });
  if (!expiring.ok) throw new Error('future hold failed');
  const replaced = await store.createHold({
    id: randomUUID(),
    crewId: CREW,
    start: '2026-12-11T13:00:00.000Z',
    end: '2026-12-11T15:00:00.000Z',
    sessionId: sessionB,
    now: later,
    ttlMinutes: 10,
  });
  if (!replaced.ok) throw new Error('expired hold still blocked the window');
}
