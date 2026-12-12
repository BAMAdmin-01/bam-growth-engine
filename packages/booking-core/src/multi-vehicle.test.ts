import { describe, expect, it } from 'vitest';
import { services } from '../../db/src/offers';
import { multiVehicleDiscount } from '../../db/src/catalog';
import { BookingEngine, PLACEHOLDER_TEST_DEPOSIT_CENTS } from './engine';
import { MemoryStore } from './memory-store';
import { quoteVisit, type CatalogService, type SizeClassId } from './quote';
import { BUSINESS_TIME_ZONE, type Schedule } from './time';

function offer(slug: string): CatalogService {
  const found = services.find((item) => item.slug === slug);
  if (!found) throw new Error(`missing ${slug}`);
  return found;
}

function vehicle(slug: string, size: SizeClassId, addonSlugs: string[] = []) {
  return {
    packageService: offer(slug),
    sizeClassId: size,
    addons: addonSlugs.map(offer),
  };
}

describe('multi-vehicle discount', () => {
  it('charges one vehicle in full and does not add a discount', () => {
    const quote = quoteVisit({
      vehicles: [vehicle('essentials', 'car')],
      travelFeeCents: 0,
      travelPending: false,
      depositBasisPoints: null,
      displayDepositBasisPoints: 2500,
      placeholder: { enabled: true, amountCents: 100 },
    });
    expect(quote.discountCents).toBe(0);
    expect(quote.vehicles[0]?.fullPrice).toBe(true);
    expect(quote.lines.some((line) => line.kind === 'discount')).toBe(false);
    expect(quote.subtotalCents).toBe(24900);
    expect(quote.calculatedDepositCents).toBe(6225);
    expect(quote.depositCents).toBe(100);
    expect(quote.placeholderDeposit).toBe(true);
    expect(quote.lines.filter((line) => line.serviceId === 'travel')).toHaveLength(1);
  });

  it('keeps the highest vehicle at full price even when it was added second', () => {
    const quote = quoteVisit({
      vehicles: [
        vehicle('essentials', 'car', ['pet-hair']),
        vehicle('deluxe', 'car'),
        vehicle('interior', 'car'),
      ],
      travelFeeCents: 3500,
      travelPending: false,
      depositBasisPoints: 2500,
      displayDepositBasisPoints: 2500,
      multiVehicleDiscountBasisPoints: multiVehicleDiscount.rateBasisPoints,
      placeholder: null,
    });
    expect(offer('pet-hair').prices.car).toBe(5000);
    expect(quote.vehicles.map((item) => item.fullPrice)).toEqual([false, true, false]);
    expect(quote.vehicles[1]?.discountCents).toBe(0);
    expect(quote.vehicles[1]?.subtotalCents).toBe(31900);
    expect(quote.vehicles[0]?.subtotalCents).toBe(24900 + 5000);
    expect(quote.vehicles[0]?.discountCents).toBe(2990);
    expect(quote.vehicles[0]?.totalCents).toBe(26910);
    expect(quote.vehicles[2]?.subtotalCents).toBe(17900);
    expect(quote.vehicles[2]?.discountCents).toBe(1790);
    expect(quote.vehicles[2]?.totalCents).toBe(16110);
    const serviceTotal = 31900 + 26910 + 16110;
    expect(quote.discountCents).toBe(2990 + 1790);
    expect(quote.lines.filter((line) => line.serviceId === 'travel')).toHaveLength(1);
    expect(quote.lines.find((line) => line.serviceId === 'travel')?.amountCents).toBe(3500);
    expect(quote.subtotalCents).toBe(serviceTotal + 3500);
    expect(quote.depositCents).toBe(Math.round((serviceTotal + 3500) * 0.25));
    expect(quote.calculatedDepositCents).toBe(quote.depositCents);
    expect(
      quote.lines.some((line) => line.name.includes('travel') && line.kind === 'discount'),
    ).toBe(false);
  });

  it('rejects a client total that does not match the catalog quote', async () => {
    const store = new MemoryStore();
    const engine = new BookingEngine({
      store,
      services,
      areas: [{ zip: '40502', city: 'Lexington', confirmed: false }],
      schedule: {
        timeZone: BUSINESS_TIME_ZONE,
        openWeekdays: [1, 2, 3, 4, 5, 6],
        horizonDays: 10,
        windows: [{ id: 'morning', label: '8:00–10:00 AM', startMinute: 480, endMinute: 600 }],
      } satisfies Schedule,
      crewId: '11111111-1111-4111-8111-111111111111',
      depositBasisPoints: null,
      displayDepositBasisPoints: 2500,
      multiVehicleDiscountBasisPoints: multiVehicleDiscount.rateBasisPoints,
      production: false,
      allowPlaceholderCheckout: true,
      tokenSecret: 'local-dev-only-change-me',
    });
    const now = new Date('2026-12-14T15:00:00.000Z');
    const open = await engine.availability({ zip: '40502', now });
    if (!open.ok || !open.inArea) throw new Error('expected an open window');
    const window = open.days[0]?.windows[0];
    if (!window) throw new Error('expected a window');
    const hold = await engine.createHold({
      sessionId: 'session-multi',
      zip: '40502',
      serviceId: offer('deluxe').id,
      sizeClassId: 'car',
      addonIds: [],
      start: window.start,
      end: window.end,
      now,
    });
    if (!hold.ok) throw new Error(hold.error);
    const vehicles = [
      {
        serviceId: offer('essentials').id,
        sizeClassId: 'car' as const,
        addonIds: [offer('pet-hair').id],
        petHairReported: true,
        petHairDeclined: false,
      },
      {
        serviceId: offer('deluxe').id,
        sizeClassId: 'car' as const,
        addonIds: [],
        petHairReported: false,
        petHairDeclined: false,
      },
    ];
    const contact = {
      firstName: 'Ada',
      lastName: 'Guest',
      email: 'ada@example.com',
      phone: '8595550100',
      smsConsent: false,
      addressLine1: '10 Elm Street',
      city: 'Lexington',
      accessInstructions: '',
    };
    const tampered = await engine.createBooking({
      idempotencyKey: '11111111-1111-4111-8111-111111111111',
      holdId: hold.hold.id,
      sessionId: 'session-multi',
      serviceId: vehicles[0].serviceId,
      sizeClassId: 'car',
      addonIds: vehicles[0].addonIds,
      vehicles,
      zip: '40502',
      contact,
      attribution: null,
      now,
      travelFeeCents: 3500,
      travelPending: false,
      claimedTotalCents: 100,
      claimedDepositCents: 100,
    });
    expect(tampered.ok).toBe(false);
    if (!tampered.ok) expect(tampered.error).toBe('total_mismatch');

    const honest = await engine.createBooking({
      idempotencyKey: '22222222-2222-4222-8222-222222222222',
      holdId: hold.hold.id,
      sessionId: 'session-multi',
      serviceId: vehicles[1].serviceId,
      sizeClassId: 'car',
      addonIds: [],
      vehicles,
      zip: '40502',
      contact,
      attribution: null,
      now,
      travelFeeCents: 3500,
      travelPending: false,
    });
    expect(honest.ok).toBe(true);
    if (!honest.ok || honest.ignored) return;
    expect(honest.quote.discountCents).toBe(2990);
    expect(honest.quote.subtotalCents).toBe(31900 + 26910 + 3500);
    expect(honest.quote.calculatedDepositCents).toBe(Math.round((31900 + 26910 + 3500) * 0.25));
    expect(honest.booking.depositCents).toBe(PLACEHOLDER_TEST_DEPOSIT_CENTS);
    expect(honest.booking.placeholderDeposit).toBe(true);
    expect(honest.quote.lines.filter((line) => line.serviceId === 'travel')).toHaveLength(1);
    const stored = await store.getBooking(honest.booking.id);
    expect(stored?.vehicles).toHaveLength(2);
    expect(stored?.subtotalCents).toBe(honest.quote.subtotalCents);
    expect(stored?.depositCents).toBe(100);
  });
});
