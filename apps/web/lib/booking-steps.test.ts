import { describe, expect, it } from 'vitest';
import { quoteVisit, type CatalogService } from '@bam/booking-core/quote';
import { assessTravel } from '@bam/booking-core/travel';
import { travelConfig, travelCopy, travelZones } from '@bam/db/catalog';
import { BOOKING_STEPS } from './booking-steps';

describe('booking step order', () => {
  it('asks for the ZIP, then the vehicle, then the service', () => {
    expect(BOOKING_STEPS).toEqual([
      'ZIP',
      'Vehicle',
      'Service',
      'Add-ons',
      'Cart',
      'Contact',
      'Time',
      'Deposit',
    ]);
    expect(BOOKING_STEPS.indexOf('ZIP')).toBeLessThan(BOOKING_STEPS.indexOf('Vehicle'));
    expect(BOOKING_STEPS.indexOf('Vehicle')).toBeLessThan(BOOKING_STEPS.indexOf('Service'));
    expect(BOOKING_STEPS.indexOf('Cart')).toBeLessThan(BOOKING_STEPS.indexOf('Contact'));
    expect(BOOKING_STEPS.indexOf('Contact')).toBeLessThan(BOOKING_STEPS.indexOf('Time'));
  });

  it('quotes the live travel table once per visit', () => {
    const zone2 = travelZones.find((zone) => zone.id === 'zone_2');
    const assessment = assessTravel('40511', {
      zones: travelZones,
      mappings: [{ zip: '40511', zoneId: 'zone_2' }],
    });
    expect(assessment?.zoneName).toBe('Zone 2');
    expect(assessment?.feeCents).toBe(zone2?.feeCents);
    const vehicle: CatalogService = {
      id: 'pkg',
      slug: 'essentials',
      name: 'Essentials',
      kind: 'package',
      summary: '',
      bookable: true,
      prices: {
        car: 24900,
        suv: 24900,
        truck: 24900,
        large_suv: 24900,
        large_truck: 24900,
        minivan: 24900,
      },
    };
    const quote = quoteVisit({
      vehicles: [
        { packageService: vehicle, sizeClassId: 'car', addons: [] },
        { packageService: vehicle, sizeClassId: 'suv', addons: [] },
      ],
      travelFeeCents: assessment?.feeCents ?? null,
      travelPending: assessment?.pending ?? true,
      multiVehicleDiscountBasisPoints: 0,
      depositBasisPoints: 2500,
      placeholder: { enabled: true, amountCents: 100 },
    });
    expect(quote.travelFeeCents).toBe(3500);
    expect(quote.lines.filter((line) => line.serviceId === 'travel')).toHaveLength(1);
    expect(quote.subtotalCents).toBe(24900 * 2 + 3500);
    expect(assessTravel('40502', travelConfig)?.feeCents).toBe(0);
    expect(assessTravel('90210', travelConfig)?.reason).toBe('unknown_zip');
    expect(travelCopy.preliminary).toMatch(/preliminary estimate/i);
    expect(travelCopy.review).toMatch(/not qualify for free travel/i);
    expect(JSON.stringify(travelCopy)).not.toMatch(/Hays/);
  });
});
