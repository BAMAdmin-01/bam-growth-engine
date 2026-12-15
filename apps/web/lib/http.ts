import { NextResponse } from 'next/server';

const MESSAGES: Record<string, string> = {
  invalid_zip: 'Enter a 5-digit ZIP code.',
  out_of_area: 'Enter a 5-digit ZIP. We will confirm we can reach you before the visit.',
  overlap: 'That arrival window was just taken. Please pick another one.',
  hold_expired: 'That hold expired. Please pick a window again.',
  hold_missing: 'That hold is no longer available. Please pick a window again.',
  hold_not_active: 'That hold is no longer available. Please pick a window again.',
  window_not_offered: 'That window is not on the schedule.',
  not_purchasable: 'Online payment is off until real prices are set.',
  not_bookable: 'That service cannot be booked on this preview.',
  addon_not_offered: 'That add-on is not offered with the selected service.',
  quote_required: 'Vans are quoted, not booked online. There is no deposit.',
  too_many_vehicles: 'Online booking covers up to two vehicles. Call us for a larger visit.',
  invalid_contact: 'Check the name, email, phone, and address.',
  invalid_idempotency_key: 'Start the booking again.',
  idempotency_mismatch: 'This booking was already started with different details.',
  not_found: 'We could not find that booking.',
  amount_mismatch: 'The deposit amount did not match. Nothing extra was charged.',
  total_mismatch: 'The total did not match the catalog. The booking was not saved.',
  invalid: 'That request could not be read.',
  forbidden: 'This action is not available.',
  rate_limited: 'Too many tries. Wait a few minutes and try again.',
  live_key_refused: 'A live Stripe key was refused. Use test-mode keys on this site.',
};

export function errorBody(error: string, status: number): NextResponse {
  return NextResponse.json(
    { error, message: MESSAGES[error] ?? 'Something went wrong. Please try again.' },
    { status },
  );
}

export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  const host = req.headers.get('host');
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 40, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

export function clientKey(req: Request, bucket: string): string {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  return `${bucket}:${ip}`;
}

export async function readJson(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    return null;
  }
}

export function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

export function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

export function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}
