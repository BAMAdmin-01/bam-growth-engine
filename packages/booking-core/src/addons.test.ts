import { describe, expect, it } from 'vitest';
import { addonOfferedWithService } from './addons';

describe('add-on eligibility', () => {
  const hidden = [
    'deluxe',
    'bam-detail',
    'interior',
    'interior-deluxe',
    'exterior',
    'bam-exterior',
  ];
  const interiorAddons = [
    'pet-hair',
    'hot-mess',
    'shampooing',
    'stain-odor',
    'air-purification',
    'leather-conditioning',
    'uv-dressing',
  ];

  it('offers ceramic sealant only with Essentials Detail', () => {
    expect(addonOfferedWithService('ceramic-sealant', 'essentials')).toBe(true);
    for (const slug of hidden) {
      expect(addonOfferedWithService('ceramic-sealant', slug)).toBe(false);
    }
  });

  it('leaves interior add-ons available on full and interior services', () => {
    expect(addonOfferedWithService('hot-mess', 'deluxe')).toBe(true);
    expect(addonOfferedWithService('pet-hair', 'interior')).toBe(true);
  });

  it('hides interior add-ons on exterior-only services', () => {
    for (const addon of interiorAddons) {
      expect(addonOfferedWithService(addon, 'exterior')).toBe(false);
      expect(addonOfferedWithService(addon, 'bam-exterior')).toBe(false);
    }
    expect(addonOfferedWithService('headlight-restoration', 'exterior')).toBe(true);
    expect(addonOfferedWithService('ceramic-sealant', 'exterior')).toBe(false);
  });

  it('hides shampoo and UV dressing when the service already includes them', () => {
    expect(addonOfferedWithService('shampooing', 'essentials')).toBe(true);
    expect(addonOfferedWithService('shampooing', 'deluxe')).toBe(false);
    expect(addonOfferedWithService('shampooing', 'bam-detail')).toBe(false);
    expect(addonOfferedWithService('shampooing', 'interior-deluxe')).toBe(false);
    expect(addonOfferedWithService('uv-dressing', 'essentials')).toBe(true);
    expect(addonOfferedWithService('uv-dressing', 'deluxe')).toBe(false);
    expect(addonOfferedWithService('uv-dressing', 'interior-deluxe')).toBe(false);
    expect(addonOfferedWithService('uv-dressing', 'bam-detail')).toBe(false);
    expect(addonOfferedWithService('leather-conditioning', 'deluxe')).toBe(true);
  });

  it('offers truck bed cleaning only for truck sizes when the size is known', () => {
    expect(addonOfferedWithService('truck-bed', 'essentials')).toBe(true);
    expect(addonOfferedWithService('truck-bed', 'essentials', 'truck')).toBe(true);
    expect(addonOfferedWithService('truck-bed', 'essentials', 'large_truck')).toBe(true);
    expect(addonOfferedWithService('truck-bed', 'essentials', 'car')).toBe(false);
    expect(addonOfferedWithService('truck-bed', 'essentials', 'suv')).toBe(false);
    expect(addonOfferedWithService('truck-bed', 'essentials', 'minivan')).toBe(false);
  });
});
