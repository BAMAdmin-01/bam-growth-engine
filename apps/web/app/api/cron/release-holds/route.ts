import { NextResponse } from 'next/server';
import { isProduction } from '@/lib/env';
import { getRuntime } from '@/lib/runtime';

function allowed(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return !isProduction() && process.env.NODE_ENV !== 'production';
  return req.headers.get('authorization') === `Bearer ${secret}`;
}

export async function POST(req: Request) {
  if (!allowed(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  await getRuntime().store.expireHolds(new Date().toISOString());
  return NextResponse.json({ ok: true });
}
