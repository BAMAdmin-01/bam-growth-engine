import { describe, expect, it } from 'vitest';
import { checkServiceZip } from './zip-check';

describe('homepage ZIP checker', () => {
  it('discloses free, priority-free, $35, and $50 tiers and rejects unsupported ZIPs', () => {
    expect(checkServiceZip('40502')).toMatchObject({ supported: true, feeUsd: 0, priority: false });
    expect(checkServiceZip('40502').message).toMatch(/free within 25 miles/);
    expect(checkServiceZip('40324')).toMatchObject({ supported: true, feeUsd: 0, priority: true });
    expect(checkServiceZip('40324').message).toMatch(/free within 30 miles/);
    expect(checkServiceZip('40403')).toMatchObject({ supported: true, feeUsd: 35 });
    expect(checkServiceZip('40403').message).toMatch(/\$35/);
    expect(checkServiceZip('40372')).toMatchObject({ supported: true, feeUsd: 50 });
    expect(checkServiceZip('40372').message).toMatch(/\$50/);
    expect(checkServiceZip('40484').supported).toBe(false);
    expect(checkServiceZip('90210').supported).toBe(false);
    expect(checkServiceZip('90210').message).toMatch(/Call or text/);
  });
});
