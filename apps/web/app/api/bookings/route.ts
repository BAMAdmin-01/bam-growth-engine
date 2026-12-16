import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SIZE_CLASS_IDS, decodeAttributionCookie, type SizeClassId } from '@bam/booking-core';
import type { BookedVehicle } from '@bam/booking-core';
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

function asVehicles(
  value: unknown,
): Array<Omit<BookedVehicle, 'subtotalCents' | 'discountCents' | 'totalCents'>> | null {
  if (value === undefined) return [];
  if (!Array.isArray(value)) return null;
  const vehicles = [];
  for (const item of value) {
    const row = asRecord(item);
    const size = asString(row?.sizeClassId);
    if (!row || !sizes.has(size)) return null;
    const year = typeof row.year === 'number' && Number.isInteger(row.year) ? row.year : null;
    const latest = new Date().getFullYear() + 1;
    const make = asString(row.make).slice(0, 80);
    const model = asString(row.model).slice(0, 80);
    const trim = asString(row.trim).slice(0, 40);
    vehicles.push({
      serviceId: asString(row.serviceId),
      sizeClassId: size as SizeClassId,
      addonIds: asStringArray(row.addonIds),
      petHairReported: row.petHairReported === true,
      petHairDeclined: row.petHairDeclined === true,
      ...(year != null && year >= 1990 && year <= latest ? { year } : {}),
      ...(make ? { make } : {}),
      ...(model ? { model } : {}),
      ...(trim ? { trim } : {}),
    });
  }
  return vehicles;
}

function claimedCents(value: unknown): number | null | undefined {
  if (value === undefined || value === null) return undefined;
  return typeof value === 'number' && Number.isInteger(value) ? value : Number.NaN;
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'bookings'), 15)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  const contact = asRecord(body?.contact);
  const size = asString(body?.sizeClassId);
  const vehicles = asVehicles(body?.vehicles);
  if (!body || !contact || !sizes.has(size) || !vehicles) return errorBody('invalid', 400);
  const jar = await cookies();
  const attribution = decodeAttributionCookie(jar.get('bam_attr')?.value);
  const travel = validateTravelFee(asString(body.zip));
  const travelPending = travel.verificationStatus !== 'verified' || travel.travelFeeCents === null;
  const result = await getRuntime().engine.createBooking({
    idempotencyKey: asString(body.idempotencyKey),
    holdId: asString(body.holdId),
    sessionId: asString(body.sessionId),
    serviceId: asString(body.serviceId),
    sizeClassId: size as SizeClassId,
    addonIds: asStringArray(body.addonIds),
    vehicles,
    zip: asString(body.zip),
    travelFeeCents: travel.travelFeeCents,
    travelPending,
    claimedTotalCents: claimedCents(body.claimedTotalCents),
    claimedDepositCents: claimedCents(body.claimedDepositCents),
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
  return NextResponse.json({
    ...publicBooking(result.booking, serviceName(result.booking.serviceId)),
    confirmationToken: result.confirmationToken,
    holdExpiresAt: result.holdExpiresAt,
    reused: result.reused,
    quote: {
      subtotalCents: result.quote.subtotalCents,
      totalCents: result.quote.totalCents,
      discountCents: result.quote.discountCents,
      calculatedDepositCents: result.quote.calculatedDepositCents,
      depositCents: result.quote.depositCents,
      placeholderDeposit: result.quote.placeholderDeposit,
      travelFeeCents: result.quote.travelFeeCents,
    },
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
