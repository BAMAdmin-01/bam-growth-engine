import { NextResponse } from 'next/server';
import { getGiftLedger } from '@bam/booking-core';
import { asRecord, asString, errorBody, readJson, sameOrigin } from '@/lib/http';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const cardId = asString(body.cardId);
  const reason = asString(body.reason);
  const ledger = getGiftLedger();
  const result =
    body.action === 'void'
      ? ledger.voidCard(cardId, reason)
      : ledger.adjust(cardId, Number(body.deltaCents), reason);
  if (!result.ok) return errorBody('invalid', 400);
  return NextResponse.json({ ok: true });
}
