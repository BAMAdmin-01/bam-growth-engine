import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { quoteVisit, type CatalogService } from './quote';
import { resolveTravelFeeForAddress, type RoutingProvider } from './routing';
import {
  displayMiles,
  feeForUnroundedMiles,
  priorityMileagePolicy,
  standardMileagePolicy,
  assessTravel,
} from './travel';
import { serviceAreaZips } from '../../db/src/service-area-zips';
import {
  mileagePolicyForZip,
  priorityMarketZips,
  preliminaryPriorityMessage,
  travelConfig,
  travelCopy,
  travelZones,
} from '../../db/src/travel';

const vehicle: CatalogService = {
  id: 'pkg',
  slug: 'essentials',
  name: 'Essentials',
  kind: 'package',
  summary: '',
  bookable: true,
  prices: {
    car: 10000,
    suv: 10000,
    truck: 10000,
    large_suv: 10000,
    large_truck: 10000,
    minivan: 10000,
  },
};

function milesProvider(miles: number | null): RoutingProvider {
  return {
    async geocode() {
      return { lat: 2, lon: 2 };
    },
    async drivingMiles() {
      return miles;
    },
  };
}

describe('priority growth markets', () => {
  it('uses unrounded miles on both policies', () => {
    const standard = [25, 25.01, 30, 30.01, 35, 35.01, 45, 45.01].map(
      (miles) => feeForUnroundedMiles(miles, standardMileagePolicy).feeCents,
    );
    const priority = [25, 25.01, 30, 30.01, 35, 35.01, 45, 45.01].map(
      (miles) => feeForUnroundedMiles(miles, priorityMileagePolicy).feeCents,
    );
    expect(standard).toEqual([0, 3500, 3500, 3500, 3500, 5000, 5000, null]);
    expect(priority).toEqual([0, 0, 0, 3500, 3500, 5000, 5000, null]);
    expect(displayMiles(25.04)).toBe('25.0');
    expect(feeForUnroundedMiles(25.04, standardMileagePolicy).feeCents).toBe(3500);
    expect(feeForUnroundedMiles(30.04, priorityMileagePolicy).feeCents).toBe(3500);
  });

  it('gives the seven priority ZIPs complimentary travel through 30 miles without editing the audit', () => {
    const before = serviceAreaZips.find((row) => row.zip === '40324');
    expect(before?.representativeDrivingMiles).toBe(27.3);
    expect(before?.preliminaryFeeUsd).toBe(35);
    expect(before?.spansMultipleTiers).toBe(true);
    for (const zip of priorityMarketZips) {
      expect(mileagePolicyForZip(zip).complimentaryMaxMiles).toBe(30);
      expect(feeForUnroundedMiles(30, mileagePolicyForZip(zip)).feeCents).toBe(0);
      expect(feeForUnroundedMiles(30.01, mileagePolicyForZip(zip)).feeCents).toBe(3500);
      const row = serviceAreaZips.find((item) => item.zip === zip);
      expect(row?.spansMultipleTiers).toBe(true);
      expect(assessTravel(zip, travelConfig)).toMatchObject({
        reason: 'address_required',
        feeCents: null,
        pending: true,
      });
    }
    expect(before?.representativeDrivingMiles).toBe(27.3);
    expect(before?.preliminaryFeeUsd).toBe(35);
    expect(travelCopy.spanning).toMatch(/does not set it/i);
    expect(travelCopy.spanning).not.toMatch(/\$0|\$35|\$50/);
    for (const zip of ['40324', '40347', '40361', '40383', '40475', '40356', '40391']) {
      const message = preliminaryPriorityMessage(zip);
      expect(message).toMatch(/complimentary travel is likely/i);
      expect(message).toMatch(/actual service address/i);
      expect(message).toMatch(/does not guarantee/i);
      expect(assessTravel(zip, travelConfig)?.feeCents).toBeNull();
    }
    expect(preliminaryPriorityMessage('40502')).toBeNull();
    const source = readFileSync(
      new URL('../../db/src/service-area-zips.ts', import.meta.url),
      'utf8',
    );
    expect(source).toContain('representativeDrivingMiles: 27.3');
    expect(source).toContain('preliminaryFeeUsd: 35');
  });

  it('charges one travel fee for many vehicles and holds a failed route for review', async () => {
    const preliminary = assessTravel('40502', travelConfig);
    const verified = await resolveTravelFeeForAddress({
      addressLine1: '10 Elm Street',
      city: 'Lexington',
      region: 'KY',
      zip: '40502',
      zones: travelZones,
      origin: { lat: 0, lon: 0 },
      provider: milesProvider(25.01),
      preliminary,
      policy: mileagePolicyForZip('40502'),
      timeoutMs: 40,
    });
    expect(verified.travelFeeCents).toBe(3500);
    const quote = quoteVisit({
      vehicles: [
        { packageService: vehicle, sizeClassId: 'car', addons: [] },
        { packageService: vehicle, sizeClassId: 'suv', addons: [] },
      ],
      travelFeeCents: verified.travelFeeCents,
      travelPending: false,
      multiVehicleDiscountBasisPoints: 0,
      depositBasisPoints: null,
      placeholder: { enabled: true, amountCents: 100 },
    });
    expect(quote.lines.filter((line) => line.serviceId === 'travel')).toHaveLength(1);
    expect(quote.subtotalCents).toBe(20000 + 3500);
    expect(quote.depositCents).toBe(100);
    expect(quote.placeholderDeposit).toBe(true);

    const failed = await resolveTravelFeeForAddress({
      addressLine1: '10 Elm Street',
      city: 'Lexington',
      region: 'KY',
      zip: '40502',
      zones: travelZones,
      origin: { lat: 0, lon: 0 },
      provider: {
        async geocode() {
          return null;
        },
        async drivingMiles() {
          return 1;
        },
      },
      preliminary,
      policy: mileagePolicyForZip('40502'),
      timeoutMs: 40,
    });
    expect(failed.verificationStatus).toBe('manual_review_required');
    expect(failed.overrideApplied).toBe(false);
    expect(failed.travelFeeUsd).toBeNull();
    expect(failed.drivingMiles).toBeNull();

    const special = await resolveTravelFeeForAddress({
      addressLine1: '100 Rose Street',
      city: 'Lexington',
      region: 'KY',
      zip: '40536',
      zones: travelZones,
      origin: { lat: 0, lon: 0 },
      provider: milesProvider(8),
      preliminary: assessTravel('40536', travelConfig),
      policy: mileagePolicyForZip('40536'),
      forceManualReview: true,
      timeoutMs: 40,
    });
    expect(special.verificationStatus).toBe('manual_review_required');
    expect(special.travelFeeUsd).toBeNull();
    expect(assessTravel('90210', travelConfig)?.reason).toBe('unknown_zip');
    expect(assessTravel('40410', travelConfig)?.reason).toBe('manual_review');
  });

  it('does not contain a straight-line fallback in the routing module', () => {
    const source = readFileSync(new URL('./routing.ts', import.meta.url), 'utf8');
    expect(source).not.toMatch(/haversine|Math\.acos|Math\.hypot/);
  });
});
