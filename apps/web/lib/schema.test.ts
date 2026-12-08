import { describe, expect, it } from 'vitest';
import { localBusiness } from './schema';

describe('local business schema', () => {
  it('names the LLC and does not invent an aggregate rating', () => {
    const data = localBusiness();
    expect(data.name).toBe('BAM Mobile Detailing LLC');
    expect(JSON.stringify(data)).not.toContain('aggregateRating');
    expect(JSON.stringify(data)).not.toContain('reviewCount');
    expect(String(data.description)).toContain('IDA-certified');
    expect(String(data.description)).not.toContain('IDA-certified company');
  });
});
