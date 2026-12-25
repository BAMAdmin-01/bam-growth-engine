import { describe, expect, it } from 'vitest';
import { quoteVisit, type CatalogService } from './quote';
import { resolveTravelFeeForAddress, type RoutingProvider } from './routing';
import { assessTravel, type TravelZone } from './travel';
import { serviceAreaZips } from '../../db/src/service-area-zips';
import { mileagePolicyForZip, travelConfig, travelZones } from '../../db/src/travel';

const origin = { lat: 1, lon: 1 };
const zones: TravelZone[] = travelZones;

function provider(miles: number | null, geocodeFails = false): RoutingProvider {
  return {
    async geocode() {
      if (geocodeFails) return null;
      return { lat: 2, lon: 2 };
    },
    async drivingMiles() {
      return miles;
    },
  };
}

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

describe('verified ZIP travel table', () => {
  it('loads the audit rows and prices zones 1 through 4 from the preliminary tier', () => {
    expect(serviceAreaZips).toHaveLength(67);
    expect(assessTravel('40502', travelConfig)).toMatchObject({
      outcome: 'included',
      feeCents: 0,
      reason: 'estimated',
    });
    expect(assessTravel('40357', travelConfig)).toMatchObject({
      zoneId: 'zone_2',
      feeCents: 3500,
    });
    expect(serviceAreaZips.find((row) => row.zip === '40370')).toMatchObject({
      preliminaryTier: 3,
      preliminaryFeeUsd: 50,
      spansMultipleTiers: true,
    });
    expect(assessTravel('40370', travelConfig)).toMatchObject({
      reason: 'estimated',
      feeCents: 3500,
      pending: false,
    });
    expect(serviceAreaZips.find((row) => row.zip === '40334')).toMatchObject({
      preliminaryTier: 4,
      preliminaryFeeUsd: null,
      spansMultipleTiers: true,
    });
    expect(assessTravel('40334', travelConfig)).toMatchObject({
      reason: 'estimated',
      feeCents: 5000,
    });
    expect(serviceAreaZips.find((row) => row.zip === '40356')).toMatchObject({
      preliminaryFeeUsd: 0,
      spansMultipleTiers: true,
    });
    expect(assessTravel('40356', travelConfig)).toMatchObject({
      reason: 'estimated',
      feeCents: 0,
    });
    expect(serviceAreaZips.find((row) => row.zip === '40383')).toMatchObject({
      preliminaryFeeUsd: 35,
      spansMultipleTiers: true,
    });
    expect(assessTravel('40383', travelConfig)).toMatchObject({
      reason: 'estimated',
      feeCents: 0,
    });
    expect(assessTravel('40410', travelConfig)).toMatchObject({
      reason: 'manual_review',
      feeCents: null,
      pending: true,
    });
    expect(assessTravel('40536', travelConfig)).toMatchObject({
      reason: 'manual_review',
      feeCents: null,
      pending: true,
    });
    expect(assessTravel('90210', travelConfig)).toMatchObject({
      reason: 'unknown_zip',
      feeCents: null,
    });
    expect(JSON.stringify(serviceAreaZips)).not.toMatch(/Hays|2635|Calgary|37\.9844227/);
  });

  it('keeps the parked road router able to price a supplied distance, once per visit', async () => {
    const nicholasville = {
      zip: '40356',
      status: 'review_required' as const,
      zoneId: null,
      zoneName: null,
      outcome: 'review_required' as const,
      feeCents: null,
      pending: true,
      preliminary: false,
      reason: 'manual_review' as const,
    };
    const raised = await resolveTravelFeeForAddress({
      addressLine1: '1 Main Street',
      city: 'Nicholasville',
      region: 'KY',
      zip: '40356',
      zones,
      origin,
      provider: provider(30.01),
      preliminary: nicholasville,
      policy: mileagePolicyForZip('40356'),
      timeoutMs: 50,
    });
    expect(raised.overrideApplied).toBe(true);
    expect(raised.verificationStatus).toBe('verified');
    expect(raised.travelFeeUsd).toBe(35);
    expect(raised.feeChange).toBe('adjusted');
    const up = quoteVisit({
      vehicles: [
        { packageService: vehicle, sizeClassId: 'car', addons: [] },
        { packageService: vehicle, sizeClassId: 'suv', addons: [] },
      ],
      travelFeeCents: raised.travelFeeCents,
      travelPending: false,
      multiVehicleDiscountBasisPoints: 0,
      depositBasisPoints: 2500,
      placeholder: null,
    });
    expect(up.lines.filter((line) => line.serviceId === 'travel')).toHaveLength(1);
    expect(up.travelFeeCents).toBe(3500);
    expect(up.subtotalCents).toBe(24900 * 2 + 3500);

    const versailles = {
      ...nicholasville,
      zip: '40383',
      feeCents: 3500,
      outcome: 'fee' as const,
      reason: 'estimated' as const,
      pending: false,
      status: 'estimated' as const,
    };
    const lowered = await resolveTravelFeeForAddress({
      addressLine1: '10 Main Street',
      city: 'Versailles',
      region: 'KY',
      zip: '40383',
      zones,
      origin,
      provider: provider(10),
      preliminary: versailles,
      timeoutMs: 50,
    });
    expect(lowered.travelFeeUsd).toBe(0);
    expect(lowered.feeChange).toBe('adjusted');
    const down = quoteVisit({
      vehicles: [
        { packageService: vehicle, sizeClassId: 'car', addons: [] },
        { packageService: vehicle, sizeClassId: 'truck', addons: [] },
        { packageService: vehicle, sizeClassId: 'suv', addons: [] },
      ],
      travelFeeCents: lowered.travelFeeCents,
      travelPending: false,
      multiVehicleDiscountBasisPoints: 0,
      depositBasisPoints: null,
      placeholder: null,
    });
    expect(down.travelFeeCents).toBe(0);
    expect(down.lines.filter((line) => line.serviceId === 'travel')).toHaveLength(1);
    expect(down.subtotalCents).toBe(24900 * 3);
  });

  it('does not invent a straight-line fee when routing fails or times out', async () => {
    const preliminary = assessTravel('40383', travelConfig);
    const failed = await resolveTravelFeeForAddress({
      addressLine1: '1 Main Street',
      city: 'Versailles',
      region: 'KY',
      zip: '40383',
      zones,
      origin,
      provider: provider(null, true),
      preliminary,
      timeoutMs: 50,
    });
    expect(failed).toMatchObject({
      verificationStatus: 'manual_review_required',
      overrideApplied: false,
      travelFeeUsd: null,
      travelFeeCents: null,
      drivingMiles: null,
    });

    const noRoute = await resolveTravelFeeForAddress({
      addressLine1: '1 Main Street',
      city: 'Versailles',
      region: 'KY',
      zip: '40383',
      zones,
      origin,
      provider: provider(null),
      preliminary,
      timeoutMs: 50,
    });
    expect(noRoute.drivingMiles).toBeNull();
    expect(noRoute.travelFeeUsd).toBeNull();
    expect(noRoute.overrideApplied).toBe(false);

    const hanging: RoutingProvider = {
      async geocode(_query, signal) {
        await new Promise((resolve, reject) => {
          const timer = setTimeout(resolve, 200);
          signal.addEventListener('abort', () => {
            clearTimeout(timer);
            reject(new Error('aborted'));
          });
        });
        return { lat: 9, lon: 9 };
      },
      async drivingMiles() {
        return 3;
      },
    };
    const timedOut = await resolveTravelFeeForAddress({
      addressLine1: '1 Main Street',
      city: 'Versailles',
      region: 'KY',
      zip: '40383',
      zones,
      origin,
      provider: hanging,
      preliminary,
      timeoutMs: 30,
    });
    expect(timedOut.verificationStatus).toBe('manual_review_required');
    expect(timedOut.overrideApplied).toBe(false);
    expect(timedOut.travelFeeUsd).toBeNull();
    expect(timedOut.drivingMiles).toBeNull();
    expect(timedOut.message).toMatch(/not estimated from a straight line/i);
  });
});
