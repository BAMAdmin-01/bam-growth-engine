import { describe, expect, it } from 'vitest';
import {
  placeholderCheckoutAllowed,
  quoteSelection,
  quoteVisit,
  type CatalogService,
} from './quote';
import { assessTravel, zoneForOneWayMiles, type TravelConfig, type TravelZone } from './travel';

const full: CatalogService = {
  id: 'pkg',
  slug: 'essentials',
  name: 'Essentials',
  kind: 'package',
  summary: '',
  bookable: true,
  prices: { car: null, suv: null, truck: null, large_suv: null, large_truck: null, minivan: null },
};

const addon: CatalogService = {
  id: 'addon',
  slug: 'pet-hair',
  name: 'Pet hair',
  kind: 'addon',
  summary: '',
  bookable: true,
  prices: { car: null, suv: null, truck: null, large_suv: null, large_truck: null, minivan: null },
};

describe('quote', () => {
  it('rejects ceramic sealant unless the service is Essentials Detail', () => {
    const priced = {
      car: 24900,
      suv: 24900,
      truck: 24900,
      large_suv: 24900,
      large_truck: 24900,
      minivan: 24900,
    };
    const ceramic: CatalogService = {
      ...addon,
      id: 'ceramic',
      slug: 'ceramic-sealant',
      name: 'Ceramic Sealant',
      prices: { ...priced, car: 4000 },
    };
    const essentials: CatalogService = {
      ...full,
      slug: 'essentials',
      prices: priced,
    };
    const allowed = quoteSelection({
      packageService: essentials,
      sizeClassId: 'car',
      addons: [ceramic],
      depositBasisPoints: 2500,
      placeholder: null,
    });
    expect(allowed.reasons).not.toContain('addon_not_offered');
    expect(allowed.subtotalCents).toBe(28900);
    const deluxe: CatalogService = {
      ...full,
      id: 'deluxe',
      slug: 'deluxe',
      prices: { ...priced, car: 31900 },
    };
    const rejected = quoteSelection({
      packageService: deluxe,
      sizeClassId: 'car',
      addons: [ceramic],
      depositBasisPoints: 2500,
      placeholder: null,
    });
    expect(rejected.reasons).toContain('addon_not_offered');
    expect(rejected.purchasable).toBe(false);
    expect(rejected.depositCents).toBeNull();
  });

  it('does not invent a price when the catalog is empty', () => {
    const quote = quoteSelection({
      packageService: full,
      sizeClassId: 'car',
      addons: [addon],
      depositBasisPoints: null,
      placeholder: null,
    });
    expect(quote.subtotalCents).toBeNull();
    expect(quote.depositCents).toBeNull();
    expect(quote.purchasable).toBe(false);
    expect(quote.reasons).toContain('price_tbd');
  });

  it('uses a labeled placeholder deposit only when that flag is on', () => {
    const quote = quoteSelection({
      packageService: full,
      sizeClassId: 'suv',
      addons: [],
      depositBasisPoints: null,
      placeholder: { enabled: true, amountCents: 100 },
    });
    expect(quote.purchasable).toBe(true);
    expect(quote.placeholderDeposit).toBe(true);
    expect(quote.depositCents).toBe(100);
    expect(quote.subtotalCents).toBeNull();
  });

  it('sums fixture prices in integer cents and takes the deposit from policy', () => {
    const priced: CatalogService = {
      ...full,
      prices: {
        car: 10000,
        suv: 12000,
        truck: 12000,
        large_suv: 14000,
        large_truck: 14000,
        minivan: 16000,
      },
    };
    const pricedAddon: CatalogService = {
      ...addon,
      prices: {
        car: 2500,
        suv: 2500,
        truck: 2500,
        large_suv: 2500,
        large_truck: 2500,
        minivan: 2500,
      },
    };
    const quote = quoteSelection({
      packageService: priced,
      sizeClassId: 'car',
      addons: [pricedAddon],
      depositBasisPoints: 2500,
      placeholder: null,
    });
    expect(quote.subtotalCents).toBe(12500);
    expect(quote.depositCents).toBe(3125);
    expect(quote.placeholderDeposit).toBe(false);
  });

  it('charges travel once per visit and does not invent a fee for an unknown ZIP', () => {
    const zones: TravelZone[] = [
      { id: 'zone_1', name: 'Zone 1', minMiles: 0, maxMiles: 25, feeCents: 0, outcome: 'included' },
      { id: 'zone_2', name: 'Zone 2', minMiles: 25, maxMiles: 35, feeCents: 3500, outcome: 'fee' },
      { id: 'zone_3', name: 'Zone 3', minMiles: 35, maxMiles: 45, feeCents: 5000, outcome: 'fee' },
      {
        id: 'zone_4',
        name: 'Zone 4',
        minMiles: 45,
        maxMiles: null,
        feeCents: null,
        outcome: 'custom_quote',
      },
    ];
    expect(zoneForOneWayMiles(0, zones)?.id).toBe('zone_1');
    expect(zoneForOneWayMiles(25, zones)?.id).toBe('zone_1');
    expect(zoneForOneWayMiles(25.1, zones)?.id).toBe('zone_2');
    expect(zoneForOneWayMiles(35, zones)?.id).toBe('zone_2');
    expect(zoneForOneWayMiles(35.1, zones)?.id).toBe('zone_3');
    expect(zoneForOneWayMiles(45, zones)?.id).toBe('zone_3');
    expect(zoneForOneWayMiles(45.1, zones)?.id).toBe('zone_4');

    const fixture: TravelConfig = {
      zones,
      mappings: [
        { zip: '40502', zoneId: 'zone_1' },
        { zip: '40324', zoneId: 'zone_2' },
        { zip: '40475', zoneId: 'zone_3' },
        { zip: '40391', zoneId: 'zone_4' },
      ],
    };
    const priced: CatalogService = {
      ...full,
      prices: {
        car: 10000,
        suv: 10000,
        truck: 10000,
        large_suv: 10000,
        large_truck: 10000,
        minivan: 10000,
      },
    };
    const vehicle = { packageService: priced, sizeClassId: 'car' as const, addons: [] };
    const zone2 = assessTravel('40324', fixture);
    expect(zone2?.feeCents).toBe(3500);
    const many = quoteVisit({
      vehicles: [vehicle, vehicle, vehicle],
      travelFeeCents: zone2?.feeCents ?? null,
      travelPending: zone2?.pending ?? true,
      multiVehicleDiscountBasisPoints: 0,
      depositBasisPoints: 2500,
      placeholder: null,
    });
    expect(many.vehicleCount).toBe(3);
    expect(many.lines.filter((line) => line.serviceId === 'travel')).toHaveLength(1);
    expect(many.travelFeeCents).toBe(3500);
    expect(many.subtotalCents).toBe(33500);
    expect(many.depositCents).toBe(8375);

    const zone1 = assessTravel('40502', fixture);
    const included = quoteVisit({
      vehicles: [vehicle, vehicle],
      travelFeeCents: zone1?.feeCents ?? null,
      travelPending: false,
      multiVehicleDiscountBasisPoints: 0,
      depositBasisPoints: null,
      placeholder: null,
    });
    expect(included.travelFeeCents).toBe(0);
    expect(included.subtotalCents).toBe(20000);

    const zone3 = assessTravel('40475', fixture);
    expect(zone3?.feeCents).toBe(5000);
    const zone4 = assessTravel('40391', fixture);
    expect(zone4?.outcome).toBe('custom_quote');
    expect(zone4?.feeCents).toBeNull();
    expect(zone4?.pending).toBe(true);

    const unknown = assessTravel('99999', { zones, mappings: [] });
    expect(unknown?.outcome).toBe('review_required');
    expect(unknown?.feeCents).toBeNull();
    expect(unknown?.status).toBe('review_required');
    const pending = quoteVisit({
      vehicles: [vehicle, vehicle],
      travelFeeCents: unknown?.feeCents ?? null,
      travelPending: true,
      multiVehicleDiscountBasisPoints: 0,
      depositBasisPoints: 2500,
      placeholder: null,
    });
    expect(pending.reasons).toContain('travel_review');
    expect(pending.travelFeeCents).toBeNull();
    expect(pending.subtotalCents).toBe(20000);
    expect(pending.purchasable).toBe(true);
    expect(pending.lines.some((line) => line.serviceId === 'travel')).toBe(false);
    expect(assessTravel('abc', fixture)).toBeNull();
  });

  it('refuses placeholder checkout in production', () => {
    expect(placeholderCheckoutAllowed({ production: true, allowFlag: true })).toBe(false);
    expect(placeholderCheckoutAllowed({ production: false, allowFlag: true })).toBe(true);
    expect(placeholderCheckoutAllowed({ production: false, allowFlag: false })).toBe(false);
  });
});
