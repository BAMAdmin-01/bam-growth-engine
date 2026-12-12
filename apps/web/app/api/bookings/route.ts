import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SIZE_CLASS_IDS, decodeAttributionCookie, type SizeClassId } from '@bam/booking-core';
import {
  asRecord,
  asString,
  asStringArray,
  clientKey,
  errorBody,
  rateLimit,
  readJson,
  sameOrigin,
} from '@/lib/http';
import { getRuntime, publicBooking, serviceName } from '@/lib/runtime';
import { validateTravelFee } from '@/lib/server-travel';

const sizes = new Set<string>(SIZE_CLASS_IDS);

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'bookings'), 15)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const contact = asRecord(body?.contact);
  const size = asString(body?.sizeClassId);
  if (!body || !contact || !sizes.has(size)) return errorBody('invalid', 400);
  const jar = await cookies();
  const attribution = decodeAttributionCookie(jar.get('bam_attr')?.value);
  const result = await getRuntime().engine.createBooking({
    idempotencyKey: asString(body.idempotencyKey),
    holdId: asString(body.holdId),
    sessionId: asString(body.sessionId),
    serviceId: asString(body.serviceId),
    sizeClassId: size as SizeClassId,
    addonIds: asStringArray(body.addonIds),
    zip: asString(body.zip),
    contact: {
      firstName: asString(contact.firstName),
      lastName: asString(contact.lastName),
      email: asString(contact.email),
      phone: asString(contact.phone),
      smsConsent: contact.smsConsent === true,
      addressLine1: asString(contact.addressLine1),
      city: asString(contact.city),
      accessInstructions: asString(contact.accessInstructions),
      companyWebsite: asString(contact.companyWebsite),
    },
    attribution,
    now: new Date(),
  });
  if (!result.ok)
    return errorBody(result.error, result.error === 'idempotency_mismatch' ? 409 : 400);
  if (result.ignored) return NextResponse.json({ ok: true, ignored: true });
  const travel = await validateTravelFee({
    addressLine1: asString(contact.addressLine1),
    city: asString(contact.city),
    zip: asString(body.zip),
  });
  return NextResponse.json({
    ...publicBooking(result.booking, serviceName(result.booking.serviceId)),
    confirmationToken: result.confirmationToken,
    reused: result.reused,
    travel: {
      verificationStatus: travel.verificationStatus,
      overrideApplied: travel.overrideApplied,
      travelFeeUsd: travel.travelFeeUsd,
      travelFeeCents: travel.travelFeeCents,
      drivingMiles: travel.drivingMiles,
      message: travel.message,
    },
  });
}
