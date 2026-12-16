import { describe, expect, it } from 'vitest';
import { assertStoreInvariants } from './contract';
import {
  BookingEngine,
  HOLD_TTL_MINUTES,
  PAY_HOLD_MINUTES,
  PLACEHOLDER_TEST_DEPOSIT_CENTS,
  confirmationToken,
} from './engine';
import { MemoryStore } from './memory-store';
import type { CatalogService } from './quote';
import { BUSINESS_TIME_ZONE, type Schedule } from './time';

const services: CatalogService[] = [
  {
    id: '20000000-0000-4000-8000-000000000001',
    slug: 'essentials',
    name: 'Essentials Detail',
    kind: 'package',
    summary: '',
    bookable: true,
    prices: {
      car: null,
      suv: null,
      truck: null,
      large_suv: null,
      large_truck: null,
      minivan: null,
    },
  },
  {
    id: '20000000-0000-4000-8000-000000000004',
    slug: 'pet-hair',
    name: 'Pet hair',
    kind: 'addon',
    summary: '',
    bookable: true,
    prices: {
      car: null,
      suv: null,
      truck: null,
      large_suv: null,
      large_truck: null,
      minivan: null,
    },
  },
];

const schedule: Schedule = {
  timeZone: BUSINESS_TIME_ZONE,
  openWeekdays: [1, 2, 3, 4, 5, 6],
  horizonDays: 10,
  windows: [{ id: 'morning', label: '8:00–10:00 AM', startMinute: 8 * 60, endMinute: 10 * 60 }],
};

function engine(store = new MemoryStore(), production = false) {
  return new BookingEngine({
    store,
    services,
    areas: [{ zip: '40502', city: 'Lexington', confirmed: false }],
    schedule,
    crewId: '11111111-1111-4111-8111-111111111111',
    depositBasisPoints: null,
    displayDepositBasisPoints: 2500,
    multiVehicleDiscountBasisPoints: 1000,
    production,
    allowPlaceholderCheckout: true,
    tokenSecret: 'local-dev-only-change-me',
  });
}

describe('booking engine', () => {
  it('refuses a third vehicle on an online booking', async () => {
    const result = await engine().createBooking({
      idempotencyKey: '33333333-3333-4333-8333-333333333333',
      holdId: 'hold',
      sessionId: 'session',
      serviceId: 'svc',
      sizeClassId: 'car',
      addonIds: [],
      vehicles: [
        { serviceId: 'a', sizeClassId: 'car', addonIds: [] },
        { serviceId: 'b', sizeClassId: 'suv', addonIds: [] },
        { serviceId: 'c', sizeClassId: 'truck', addonIds: [] },
      ],
      zip: '40502',
      contact: {
        firstName: 'Ada',
        lastName: 'Guest',
        email: 'ada@example.com',
        phone: '8595550100',
        smsConsent: false,
        addressLine1: '10 Elm Street',
        city: 'Lexington',
      },
      attribution: null,
      now: new Date('2026-12-16T15:00:00.000Z'),
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toBe('too_many_vehicles');
  });

  it('refuses to book a van even when the class is changed to a car', async () => {
    const result = await engine().createBooking({
      idempotencyKey: '44444444-4444-4444-8444-444444444444',
      holdId: 'hold',
      sessionId: 'session',
      serviceId: 'svc',
      sizeClassId: 'car',
      addonIds: [],
      vehicles: [
        {
          serviceId: 'svc',
          sizeClassId: 'car',
          addonIds: [],
          year: 2024,
          make: 'Ford',
          model: 'Transit',
        },
      ],
      zip: '40502',
      contact: {
        firstName: 'Ada',
        lastName: 'Guest',
        email: 'ada@example.com',
        phone: '8595550100',
        smsConsent: false,
        addressLine1: '10 Elm Street',
        city: 'Lexington',
      },
      attribution: null,
      now: new Date('2026-12-16T15:00:00.000Z'),
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toBe('quote_required');
  });

  it('enforces hold overlap, booking idempotency, and webhook dedupe in memory', async () => {
    await assertStoreInvariants(new MemoryStore());
  });

  it('rejects a second customer for the same window and returns the same booking on retry', async () => {
    const store = new MemoryStore();
    const book = engine(store);
    const now = new Date();
    const open = await book.availability({ zip: '40502', now });
    expect(open.ok && open.inArea).toBe(true);
    if (!open.ok || !open.inArea) return;
    const window = open.days.flatMap((day) => day.windows).find((item) => item.available);
    expect(window).toBeTruthy();
    if (!window) return;

    const holdA = await book.createHold({
      sessionId: 'a',
      zip: '40502',
      serviceId: services[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      start: window.start,
      end: window.end,
      now,
    });
    expect(holdA.ok).toBe(true);
    if (!holdA.ok) return;

    const holdB = await book.createHold({
      sessionId: 'b',
      zip: '40502',
      serviceId: services[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      start: window.start,
      end: window.end,
      now,
    });
    expect(holdB.ok).toBe(false);
    if (holdB.ok) return;
    expect(holdB.error).toBe('overlap');

    const key = '11111111-1111-4111-8111-222222222222';
    const contact = {
      firstName: 'Ada',
      lastName: 'Guest',
      email: 'Ada@Example.com',
      phone: '(859) 555-0100',
      smsConsent: false,
      addressLine1: '10 Main Street',
      city: 'Lexington',
    };
    const first = await book.createBooking({
      idempotencyKey: key,
      holdId: holdA.hold.id,
      sessionId: 'a',
      serviceId: services[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      zip: '40502',
      contact,
      attribution: null,
      now,
    });
    expect(first.ok && first.ignored === false).toBe(true);
    if (!first.ok || first.ignored) return;
    expect(first.booking.depositCents).toBe(PLACEHOLDER_TEST_DEPOSIT_CENTS);
    expect(first.booking.placeholderDeposit).toBe(true);

    const retry = await book.createBooking({
      idempotencyKey: key,
      holdId: holdA.hold.id,
      sessionId: 'a',
      serviceId: services[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      zip: '40502',
      contact,
      attribution: null,
      now,
    });
    expect(retry.ok && retry.ignored === false && retry.reused).toBe(true);
    if (!retry.ok || retry.ignored) return;
    expect(retry.booking.id).toBe(first.booking.id);
    expect(retry.confirmationToken).toBe(
      confirmationToken('local-dev-only-change-me', first.booking.id),
    );

    const prepared = await book.prepareDeposit(first.booking.id, first.confirmationToken);
    expect(prepared.ok).toBe(true);
    if (!prepared.ok) return;
    expect(prepared.idempotencyKey).toBe(`dep_${first.booking.id}`);
    const saved = await book.rememberDeposit({
      bookingId: first.booking.id,
      paymentIntentId: 'pi_engine',
      amountCents: prepared.amountCents,
      now,
    });
    const savedAgain = await book.rememberDeposit({
      bookingId: first.booking.id,
      paymentIntentId: 'pi_engine',
      amountCents: prepared.amountCents,
      now,
    });
    expect(saved.ok && savedAgain.ok && savedAgain.reused).toBe(true);

    const event = {
      eventId: 'evt_engine',
      type: 'payment_intent.succeeded',
      paymentIntentId: 'pi_engine',
      amountCents: 100,
      now,
    };
    await book.ingestStripeEvent(event);
    await book.ingestStripeEvent(event);
    const seen = await book.readByToken(first.booking.id, first.confirmationToken);
    expect(seen?.status).toBe('confirmed');
    expect(seen).not.toHaveProperty('email');
    const byEmail = await book.readByEmail(first.booking.id, 'ada@example.com');
    expect(byEmail?.id).toBe(first.booking.id);
    const stranger = await book.readByEmail(first.booking.id, 'other@example.com');
    expect(stranger).toBeNull();
  });

  it('drops honeypot submissions and blocks placeholder checkout in production', async () => {
    const book = engine();
    const now = new Date('2026-12-08T15:00:00.000Z');
    const ignored = await book.createBooking({
      idempotencyKey: '11111111-1111-4111-8111-333333333333',
      holdId: 'missing',
      sessionId: 'a',
      serviceId: services[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      zip: '40502',
      contact: {
        firstName: 'Bot',
        lastName: 'Trap',
        email: 'bot@example.com',
        phone: '8595550199',
        smsConsent: false,
        addressLine1: '1 Spam Road',
        city: 'Lexington',
        companyWebsite: 'https://spam.example',
      },
      attribution: null,
      now,
    });
    expect(ignored.ok && ignored.ignored).toBe(true);

    const closed = engine(new MemoryStore(), true);
    const open = await closed.availability({ zip: '90210', now });
    expect(open.ok && open.needsConfirmation && open.days.length > 0).toBe(true);
    const lexington = await closed.availability({ zip: '40502', now });
    expect(lexington.ok && lexington.inArea).toBe(true);
    if (!lexington.ok || !lexington.inArea) return;
    const window = lexington.days[0]?.windows[0];
    expect(window).toBeTruthy();
    if (!window) return;
    const hold = await closed.createHold({
      sessionId: 'p',
      zip: '40502',
      serviceId: services[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      start: window.start,
      end: window.end,
      now,
    });
    expect(hold.ok).toBe(true);
    if (!hold.ok) return;
    const denied = await closed.createBooking({
      idempotencyKey: '11111111-1111-4111-8111-444444444444',
      holdId: hold.hold.id,
      sessionId: 'p',
      serviceId: services[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      zip: '40502',
      contact: {
        firstName: 'Ada',
        lastName: 'Guest',
        email: 'ada@example.com',
        phone: '8595550100',
        smsConsent: false,
        addressLine1: '10 Main Street',
        city: 'Lexington',
      },
      attribution: null,
      now,
    });
    expect(denied.ok).toBe(false);
    if (denied.ok) return;
    expect(denied.error).toBe('not_purchasable');
    expect(HOLD_TTL_MINUTES).toBe(10);
    expect(PAY_HOLD_MINUTES).toBe(5);
  });

  it('holds a pay slot for 5 minutes, blocks another session, then frees it', async () => {
    const priced: CatalogService[] = services.map((service) => ({
      ...service,
      prices: {
        car: service.kind === 'package' ? 24900 : 5000,
        suv: 24900,
        truck: 24900,
        large_suv: 24900,
        large_truck: 24900,
        minivan: 24900,
      },
    }));
    const store = new MemoryStore();
    const book = new BookingEngine({
      store,
      services: priced,
      areas: [{ zip: '40502', city: 'Lexington', confirmed: false }],
      schedule,
      crewId: '11111111-1111-4111-8111-111111111111',
      depositBasisPoints: 2500,
      displayDepositBasisPoints: 2500,
      multiVehicleDiscountBasisPoints: 1000,
      production: false,
      allowPlaceholderCheckout: true,
      tokenSecret: 'local-dev-only-change-me',
    });
    const now = new Date();
    const open = await book.availability({ zip: '40502', now });
    if (!open.ok || !open.inArea) throw new Error('expected an open day');
    const window = open.days.flatMap((day) => day.windows).find((item) => item.available);
    expect(window).toBeTruthy();
    if (!window) return;
    const hold = await book.createHold({
      sessionId: 'a',
      zip: '40502',
      serviceId: priced[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      start: window.start,
      end: window.end,
      now,
    });
    expect(hold.ok).toBe(true);
    if (!hold.ok) return;
    const booked = await book.createBooking({
      idempotencyKey: '11111111-1111-4111-8111-555555555555',
      holdId: hold.hold.id,
      sessionId: 'a',
      serviceId: priced[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      zip: '40502',
      contact: {
        firstName: 'Ada',
        lastName: 'Guest',
        email: 'ada@example.com',
        phone: '8595550100',
        smsConsent: false,
        addressLine1: '10 Main Street',
        city: 'Lexington',
      },
      attribution: null,
      now,
    });
    expect(booked.ok).toBe(true);
    if (!booked.ok || booked.ignored) return;
    expect(booked.holdExpiresAt).toBe(new Date(now.getTime() + 5 * 60_000).toISOString());
    const other = await book.createHold({
      sessionId: 'b',
      zip: '40502',
      serviceId: priced[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      start: window.start,
      end: window.end,
      now,
    });
    expect(other.ok).toBe(false);
    const deposit = await book.prepareDeposit(booked.booking.id, booked.confirmationToken);
    expect(deposit.ok).toBe(true);
    await store.expireHolds(new Date(now.getTime() + 5 * 60_000 + 1000).toISOString());
    const lateDeposit = await book.prepareDeposit(booked.booking.id, booked.confirmationToken);
    expect(lateDeposit.ok).toBe(false);
    if (lateDeposit.ok) return;
    expect(lateDeposit.error).toBe('hold_expired');
    const freed = await book.createHold({
      sessionId: 'b',
      zip: '40502',
      serviceId: priced[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      start: window.start,
      end: window.end,
      now: new Date(now.getTime() + 5 * 60_000 + 1000),
    });
    expect(freed.ok).toBe(true);
  });

  it('releases a pay hold so another session can take the slot', async () => {
    const priced: CatalogService[] = services.map((service) => ({
      ...service,
      prices: {
        car: 24900,
        suv: 24900,
        truck: 24900,
        large_suv: 24900,
        large_truck: 24900,
        minivan: 24900,
      },
    }));
    const store = new MemoryStore();
    const book = new BookingEngine({
      store,
      services: priced,
      areas: [{ zip: '40502', city: 'Lexington', confirmed: false }],
      schedule,
      crewId: '11111111-1111-4111-8111-111111111111',
      depositBasisPoints: 2500,
      displayDepositBasisPoints: 2500,
      multiVehicleDiscountBasisPoints: 1000,
      production: false,
      allowPlaceholderCheckout: true,
      tokenSecret: 'local-dev-only-change-me',
    });
    const now = new Date();
    const open = await book.availability({ zip: '40502', now });
    if (!open.ok || !open.inArea) throw new Error('expected an open day');
    const window = open.days.flatMap((day) => day.windows).find((item) => item.available);
    if (!window) throw new Error('expected a window');
    const hold = await book.createHold({
      sessionId: 'a',
      zip: '40502',
      serviceId: priced[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      start: window.start,
      end: window.end,
      now,
    });
    if (!hold.ok) throw new Error('hold');
    const booked = await book.createBooking({
      idempotencyKey: '11111111-1111-4111-8111-666666666666',
      holdId: hold.hold.id,
      sessionId: 'a',
      serviceId: priced[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      zip: '40502',
      contact: {
        firstName: 'Ada',
        lastName: 'Guest',
        email: 'ada@example.com',
        phone: '8595550100',
        smsConsent: false,
        addressLine1: '10 Main Street',
        city: 'Lexington',
      },
      attribution: null,
      now,
    });
    expect(booked.ok).toBe(true);
    expect(await book.releaseHold(hold.hold.id, 'a', now)).toBe(true);
    const next = await book.createHold({
      sessionId: 'b',
      zip: '40502',
      serviceId: priced[0]!.id,
      sizeClassId: 'car',
      addonIds: [],
      start: window.start,
      end: window.end,
      now,
    });
    expect(next.ok).toBe(true);
  });
});
