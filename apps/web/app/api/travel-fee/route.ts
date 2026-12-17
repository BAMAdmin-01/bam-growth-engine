import { NextResponse } from 'next/server';
import { asRecord, asString, clientKey, errorBody, rateLimit, readJson, sameOrigin } from '@/lib/http';
import { validateTravelFee } from '@/lib/server-travel';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'travel'), 20)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const zip = asString(body?.zip);
  if (!zip) return errorBody('invalid_contact', 400);
  const resolution = validateTravelFee(zip);
  return NextResponse.json({
    verificationStatus: resolution.verificationStatus,
    overrideApplied: resolution.overrideApplied,
    travelFeeUsd: resolution.travelFeeUsd,
    travelFeeCents: resolution.travelFeeCents,
    drivingMiles: resolution.drivingMiles,
    feeChange: resolution.feeChange,
    zoneId: resolution.zoneId,
    zoneName: resolution.zoneName,
    message: resolution.message,
  });
}
