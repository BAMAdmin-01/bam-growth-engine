import { describe, expect, it } from 'vitest';
import { assessTravel } from '@bam/booking-core/travel';
import { serviceAreaZips } from './service-area-zips';
import { serviceAreaPlaceNames, zipAreaWelcome, zipFeeSentence } from './service-area-places';
import { travelConfig } from './travel';

describe('service area places', () => {
  it('lists only the town and city names already on the audited ZIPs', () => {
    const places = serviceAreaPlaceNames();
    expect(serviceAreaZips).toHaveLength(67);
    expect(places).toContain('Lexington');
    expect(places).toContain('Georgetown');
    expect(places).toContain('Nicholasville');
    expect(places).toContain('Mount Sterling');
    expect(new Set(places).size).toBe(places.length);
    expect(places.join(' ')).not.toMatch(/Hamburg|Beaumont|Chevy Chase|Masterson|Hays|Calgary/i);
  });

  it('names a listed ZIP and still offers a quote outside the list', () => {
    expect(zipAreaWelcome('40502')).toMatchObject({
      placeName: 'Lexington',
      listed: true,
      requestQuote: false,
    });
    const outside = zipAreaWelcome('90210');
    expect(outside.requestQuote).toBe(true);
    expect(zipFeeSentence('90210')).toMatch(/not turned away/i);
    expect(zipFeeSentence('90210')).toMatch(/based on the ZIP/i);
    expect(zipFeeSentence('40502')).not.toMatch(/address/i);
  });

  it('prices a multi-tier ZIP from the town-center miles and leaves the audit row alone', () => {
    const row = serviceAreaZips.find((item) => item.zip === '40324');
    expect(row?.representativeDrivingMiles).toBe(27.3);
    expect(row?.townCenterDrivingMiles).toBe(22.4);
    expect(row?.preliminaryFeeUsd).toBe(35);
    expect(assessTravel('40324', travelConfig)).toMatchObject({
      feeCents: 0,
      pending: false,
      reason: 'estimated',
    });
    expect(row?.representativeDrivingMiles).toBe(27.3);
    expect(row?.preliminaryFeeUsd).toBe(35);
    expect(zipFeeSentence('40324')).toMatch(/based on the ZIP/i);
    expect(zipFeeSentence('40324')).toMatch(/included/i);
    expect(zipFeeSentence('40324')).not.toMatch(/address|likely/i);
    expect(assessTravel('40370', travelConfig)?.feeCents).toBe(3500);
    expect(assessTravel('40484', travelConfig)).toMatchObject({
      reason: 'custom_quote',
      feeCents: null,
      pending: true,
    });
    const berea = serviceAreaZips.find((item) => item.zip === '40403');
    expect(berea?.townCenterDrivingMiles).toBeNull();
    expect(berea?.preliminaryFeeUsd).toBe(35);
    expect(assessTravel('40403', travelConfig)).toMatchObject({
      feeCents: 3500,
      pending: false,
      reason: 'estimated',
    });
    expect(berea?.townCenterDrivingMiles).toBeNull();
    expect(zipFeeSentence('40403')).toMatch(/\$35/);
    expect(zipAreaWelcome('40403')).toMatchObject({
      placeName: 'Berea',
      requestQuote: false,
    });
  });
});
