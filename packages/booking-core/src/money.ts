/** Integer cents only. Never store or send a float amount. ADR 0012. */

export function assertCents(value: number, label = 'amount'): number {
  if (!Number.isInteger(value)) {
    throw new Error(`${label} must be integer cents`);
  }
  if (value < 0) {
    throw new Error(`${label} cannot be negative`);
  }
  return value;
}

export function formatCents(cents: number | null): string {
  if (cents === null) return 'Price TBD';
  assertCents(cents);
  const dollars = Math.floor(cents / 100);
  const rest = cents % 100;
  return `$${dollars}.${rest.toString().padStart(2, '0')}`;
}

/** Basis points: 2500 = 25.00%. Half-up to the nearest cent. */
export function percentOfCents(amountCents: number, basisPoints: number): number {
  assertCents(amountCents, 'amount');
  if (!Number.isInteger(basisPoints) || basisPoints < 0 || basisPoints > 10000) {
    throw new Error('basisPoints must be an integer from 0 to 10000');
  }
  return Math.round((amountCents * basisPoints) / 10000);
}
