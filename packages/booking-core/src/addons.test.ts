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

  it('offers ceramic sealant only with Essentials Detail', () => {
    expect(addonOfferedWithService('ceramic-sealant', 'essentials')).toBe(true);
    for (const slug of hidden) {
      expect(addonOfferedWithService('ceramic-sealant', slug)).toBe(false);
    }
  });

  it('leaves other add-ons available', () => {
    expect(addonOfferedWithService('hot-mess', 'deluxe')).toBe(true);
    expect(addonOfferedWithService('pet-hair', 'interior')).toBe(true);
  });
});
