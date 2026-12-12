import { NextResponse } from 'next/server';
import { assessTravel } from '@bam/booking-core/travel';
import { createRoadRoutingProvider, resolveTravelFeeForAddress } from '@bam/booking-core/routing';
import { travelConfig } from '@bam/db/catalog';
import { travelOrigin } from '@bam/db/travel-origin';
import {
  asRecord,
  asString,
  clientKey,
  errorBody,
  rateLimit,
  readJson,
  sameOrigin,
} from '@/lib/http';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'travel'), 20)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const addressLine1 = asString(body?.addressLine1);
  const city = asString(body?.city);
  const zip = asString(body?.zip);
  if (!addressLine1 || !city || !zip) return errorBody('invalid_contact', 400);
  const preliminary = assessTravel(zip, travelConfig);
  const resolution = await resolveTravelFeeForAddress({
    addressLine1,
    city,
    region: 'KY',
    zip,
    zones: travelConfig.zones,
    origin: { lat: travelOrigin.lat, lon: travelOrigin.lon },
    provider: createRoadRoutingProvider(),
    preliminary,
    timeoutMs: 4000,
  });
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
