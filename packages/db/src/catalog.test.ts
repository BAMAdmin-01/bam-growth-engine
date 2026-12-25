import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { assessTravel } from '@bam/booking-core/travel';
import {
  announcement,
  cityPages,
  giftCardPurchase,
  priceSourceUrl,
  maintenancePlans,
  multiVehicleDiscount,
  policies,
  serviceAreaZipListTodo,
  serviceAreaZips as legacyServiceAreaZips,
  services,
  sizeClasses,
  travelConfig,
  travelCopy,
  travelZones,
} from './catalog';

const migrationsDir = path.join(import.meta.dirname, '../../../supabase/migrations');
const sql = readdirSync(migrationsDir)
  .filter((file) => file.endsWith('.sql'))
  .sort()
  .map((file) => readFileSync(path.join(migrationsDir, file), 'utf8'))
  .join('\n');

describe('catalog prices', () => {
  it('uses integer cents from the booking shop for every bookable service', () => {
    for (const service of services) {
      expect(sql).toContain(service.id);
      expect(sql).toContain(service.slug);
      for (const price of Object.values(service.prices)) {
        expect(price).not.toBeNull();
        expect(Number.isInteger(price)).toBe(true);
        expect(price as number).toBeGreaterThan(0);
      }
    }
    expect(multiVehicleDiscount.rate).toBe(0.1);
    expect(multiVehicleDiscount.rateBasisPoints).toBe(1000);
    expect(multiVehicleDiscount.eligibility).toMatch(/same technician/i);
    expect(multiVehicleDiscount.eligibility).toMatch(/same day/i);
    expect(multiVehicleDiscount.eligibility).toMatch(/same location/i);
    expect(multiVehicleDiscount.eligibility.toLowerCase()).not.toMatch(/\bpackages?\b/);
    const carPrice = (slug: string) =>
      services.find((service) => service.slug === slug)?.prices.car;
    expect(carPrice('interior')).toBe(17900);
    expect(carPrice('exterior')).toBe(19900);
    expect(carPrice('essentials')).toBe(24900);
    expect(carPrice('interior-deluxe')).toBe(24900);
    expect(carPrice('deluxe')).toBe(31900);
    expect(carPrice('bam-exterior')).toBe(39900);
    expect(carPrice('bam-detail')).toBe(44900);
    expect(carPrice('pet-hair')).toBe(5000);
    const essentials = services.find((service) => service.slug === 'essentials');
    expect(essentials?.prices.car).toBe(24900);
    expect(essentials?.prices.minivan).toBe(29900);
    const exterior = services.find((service) => service.slug === 'exterior');
    expect(exterior?.prices.truck).toBe(21900);
    expect(exterior?.prices.suv).toBe(20900);
  });

  it('keeps maintenance plans unpublished', () => {
    expect(maintenancePlans).toEqual([]);
  });

  it('marks every demo ZIP unconfirmed', () => {
    for (const area of legacyServiceAreaZips) {
      expect(area.confirmed).toBe(false);
      expect(sql).toContain(area.zip);
    }
    expect(cityPages.filter((city) => city.namedOnCurrentSite).map((city) => city.name)).toEqual([
      'Georgetown',
      'Nicholasville',
      'Richmond',
      'Berea',
    ]);
    expect(announcement.enabled).toBe(true);
    expect(announcement.message).toBe('GIVE THE PERFECT GIFT! — SHOP GIFT CARDS →');
    expect(announcement.message).not.toMatch(/bonus|holiday|sale/i);
    expect(giftCardPurchase.nativeCheckoutEnabled).toBe(false);
    expect(giftCardPurchase.externalUrl).toBeNull();
    expect(priceSourceUrl).toBe('https://app.urable.com/virtual-shop/olVdEEwfde1Mfb4ymXNW');
    expect(serviceAreaZipListTodo).toBe(true);
    expect(policies.deposit).toMatch(/25%/);
    expect(policies.veterans).not.toMatch(/10%|code/i);
    expect(policies.guarantee).toMatch(/24 hours/);
    expect(JSON.stringify(policies)).not.toMatch(/late fee|same-day/i);
    expect(policies.home).toMatch(/do not need to be home/i);
    const deluxe = services.find((service) => service.slug === 'deluxe');
    const bam = services.find((service) => service.slug === 'bam-detail');
    expect(deluxe?.inclusions.join(' ')).not.toMatch(/polish/i);
    expect(deluxe?.inclusions).toContain('Cloth seats & carpets shampooed');
    expect(deluxe?.inclusions.join(' ')).not.toMatch(/dry shampoo/i);
    expect(deluxe?.inclusions.join(' ')).not.toMatch(/heated extraction/i);
    const deluxeInterior = services.find((service) => service.slug === 'interior-deluxe');
    expect(deluxeInterior?.inclusions).toContain('Cloth seats & carpets shampooed');
    expect(deluxeInterior?.inclusions.join(' ')).not.toMatch(/dry shampoo/i);
    expect(deluxeInterior?.inclusions.join(' ')).not.toMatch(/heated extraction/i);
    expect(JSON.stringify(services)).not.toMatch(/dry shampoo/i);
    expect(
      JSON.stringify(services.filter((service) => service.kind === 'package')),
    ).not.toMatch(/heated extraction/i);
    expect(deluxe?.summary).toMatch(/not included/i);
    expect(bam?.inclusions).toContain('Cloth seats & carpets shampooed & steam cleaned');
    expect(bam?.inclusions).toContain('Full interior steam clean & cabin decontamination');
    expect(bam?.inclusions).toContain('Machine-applied wax');
    expect(bam?.inclusions.join(' ')).not.toMatch(/machine polish|paint enhancement/i);
    expect(bam?.inclusions.join(' ')).not.toMatch(/heated extraction/i);
    expect(services.find((service) => service.slug === 'bam-exterior')?.inclusions).toContain(
      'Single-step machine polish and paint enhancement',
    );
    expect(services.find((service) => service.slug === 'stain-odor')?.summary).toMatch(
      /heated extraction/i,
    );
    expect(policies.giftCards).toMatch(/never expire/);
    expect(policies.giftCards).not.toMatch(/no bonus|no sale price/i);
    expect(policies.headliner).toMatch(/Headliner cleaning is not included/);
    expect(services.find((service) => service.slug === 'headlight-restoration')?.durationMin).toBe(
      45,
    );
    expect(services.find((service) => service.slug === 'essentials')?.audience).toBe(
      'Best for well-kept vehicles that need a thorough interior and exterior refresh.',
    );
    expect(services.find((service) => service.slug === 'deluxe')?.audience).toBe(
      'Best for family vehicles, stains, buildup, or vehicles that need a deeper clean.',
    );
    expect(services.find((service) => service.slug === 'bam-detail')?.audience).toBe(
      'Our most comprehensive service for a deeply cleaned, polished, showroom-style finish, inside and out.',
    );
    expect(services.find((service) => service.slug === 'interior')?.audience).toBe(
      'Best for well-kept vehicles that need a thorough interior refresh.',
    );
    expect(services.find((service) => service.slug === 'interior-deluxe')?.audience).toBe(
      'Best for family vehicles, stains, buildup, or vehicles that need a deeper interior clean.',
    );
    expect(services.find((service) => service.slug === 'pet-hair')?.group).toBe('addon');
    expect(services.find((service) => service.slug === 'hot-mess')?.prices.car).toBe(4000);
    expect(services.find((service) => service.slug === 'its-wrecked')).toBeUndefined();
    expect(services.find((service) => service.slug === 'ceramic-sealant')?.popular).toBe(true);
    expect(sizeClasses.map((size) => size.id)).toEqual([
      'car',
      'suv',
      'truck',
      'large_suv',
      'large_truck',
      'minivan',
    ]);
  });

  it('keeps travel zones editable and does not publish the yardstick address', () => {
    expect(travelZones.map((zone) => [zone.id, zone.feeCents])).toEqual([
      ['zone_1', 0],
      ['zone_2', 3500],
      ['zone_3', 5000],
      ['zone_4', null],
    ]);
    expect(travelConfig.zips).toHaveLength(67);
    expect(travelZones).toHaveLength(4);
    const publicCopy = JSON.stringify({ travelCopy, zips: travelConfig.zips });
    expect(publicCopy).not.toMatch(/Hays|2635|Calgary|37\.9844227/);
    expect(assessTravel('40502', travelConfig)?.feeCents).toBe(0);
    expect(assessTravel('90210', travelConfig)?.reason).toBe('unknown_zip');
    expect(assessTravel('40410', travelConfig)?.feeCents).toBeNull();
    expect(assessTravel('40536', travelConfig)?.reason).toBe('manual_review');
  });
});
