import { NextResponse } from 'next/server';
import { getGiftLedger } from '@bam/booking-core';
import { asRecord, asString, errorBody, readJson, sameOrigin } from '@/lib/http';
import { drainOutbox, getRuntime, publicBooking, serviceName } from '@/lib/runtime';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const bookingId = asString(body.bookingId);
  const token = asString(body.confirmationToken);
  const { engine, store } = getRuntime();
  const visible = await engine.readByToken(bookingId, token);
  if (!visible) return errorBody('not_found', 404);
  const application = getGiftLedger().applicationFor(bookingId);
  if (!application || application.kind !== 'bam' || application.dueNowCents !== 0) {
    return errorBody('invalid', 400);
  }
  const confirmed = await store.confirmCoveredDeposit(bookingId);
  if (!confirmed) return errorBody('not_found', 404);
  await drainOutbox();
  const updated = await engine.readByToken(bookingId, token);
  if (!updated) return errorBody('not_found', 404);
  return NextResponse.json(publicBooking(updated, serviceName(updated.serviceId)));
}
