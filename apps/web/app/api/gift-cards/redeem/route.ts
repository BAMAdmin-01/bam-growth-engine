import { NextResponse } from 'next/server';
import { getGiftLedger, isBamGiftCode, saneGiftCode, urableGiftSync } from '@bam/booking-core';
import { asRecord, asString, errorBody, readJson, sameOrigin } from '@/lib/http';
import { getRuntime } from '@/lib/runtime';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const code = asString(body.code).trim();
  const bookingId = asString(body.bookingId);
  const token = asString(body.confirmationToken);
  if (!saneGiftCode(code)) return errorBody('invalid', 400);
  const { engine, store } = getRuntime();
  const visible = await engine.readByToken(bookingId, token);
  if (!visible) return errorBody('not_found', 404);
  const booking = await store.getBooking(bookingId);
  if (!booking || booking.depositCents == null || booking.totalCents == null) {
    return errorBody('not_found', 404);
  }
  const balanceCents = Math.max(0, booking.totalCents - booking.depositCents);
  const ledger = getGiftLedger();
  if (isBamGiftCode(code)) {
    const redeemed = await ledger.redeem({
      code,
      bookingId,
      depositCents: booking.depositCents,
      balanceCents,
    });
    if (!redeemed.ok) {
      return NextResponse.json(
        {
          error: redeemed.error,
          message:
            redeemed.error === 'unknown'
              ? 'That BAM gift card code was not found.'
              : 'That gift card cannot be used.',
        },
        { status: 400 },
      );
    }
    const application = redeemed.application;
    return NextResponse.json({
      kind: 'bam',
      codeMask: application.codeMask,
      appliedDepositCents: application.appliedDepositCents,
      reservedBalanceCents: application.reservedBalanceCents,
      cardRemainingCents: application.cardRemainingCents,
      dueNowCents: application.dueNowCents,
      message:
        application.dueNowCents === 0
          ? 'This gift card covers the deposit. Nothing is due today.'
          : 'Part of this gift card is applied to the deposit.',
      urable: urableGiftSync(application),
    });
  }
  const flagged = ledger.flagExisting({
    code,
    bookingId,
    depositCents: booking.depositCents,
  });
  return NextResponse.json({
    kind: 'urable',
    codeMask: flagged.codeMask,
    appliedDepositCents: 0,
    reservedBalanceCents: 0,
    dueNowCents: flagged.dueNowCents,
    message: "We'll apply your existing gift card to your final invoice.",
    flag: flagged.flag,
    urable: urableGiftSync(flagged),
  });
}
