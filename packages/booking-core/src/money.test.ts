import { describe, expect, it } from 'vitest';
import { assertCents, formatCents, percentOfCents } from './money';

describe('money', () => {
  it('rejects floats and negatives', () => {
    expect(() => assertCents(10.5)).toThrow(/integer cents/);
    expect(() => assertCents(-1)).toThrow(/negative/);
  });

  it('formats null as Price TBD and cents as dollars', () => {
    expect(formatCents(null)).toBe('Price TBD');
    expect(formatCents(0)).toBe('$0.00');
    expect(formatCents(100)).toBe('$1.00');
    expect(formatCents(24999)).toBe('$249.99');
  });

  it('rounds percentage deposits half-up', () => {
    expect(percentOfCents(1000, 2500)).toBe(250);
    expect(percentOfCents(1, 5000)).toBe(1);
    expect(percentOfCents(333, 3333)).toBe(111);
  });
});
