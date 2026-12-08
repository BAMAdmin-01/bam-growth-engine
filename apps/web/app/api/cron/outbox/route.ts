import { NextResponse } from 'next/server';
import { drainOutbox } from '@/lib/runtime';
import { isProduction } from '@/lib/env';

function allowed(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return !isProduction() && process.env.NODE_ENV !== 'production';
  return req.headers.get('authorization') === `Bearer ${secret}`;
}

export async function POST(req: Request) {
  if (!allowed(req)) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  await drainOutbox();
  return NextResponse.json({ ok: true });
}
