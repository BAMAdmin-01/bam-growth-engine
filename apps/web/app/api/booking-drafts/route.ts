import { NextResponse } from 'next/server';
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
import { saveBookingDraft } from '@/lib/booking-drafts';
import type { DraftVehicle, DraftWrite } from '@bam/booking-core/drafts';
import { yearMakeModelTrim } from '@bam/booking-core';

function vehiclesFrom(value: unknown): DraftVehicle[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    const row = asRecord(item);
    if (!row) return [];
    const year = typeof row.year === 'number' ? row.year : null;
    const make = typeof row.make === 'string' ? row.make.slice(0, 80) : '';
    const model = typeof row.model === 'string' ? row.model.slice(0, 80) : '';
    const trim = typeof row.trim === 'string' ? row.trim.slice(0, 40) : '';
    const line = yearMakeModelTrim({ year, make, model, trim });
    return [
      {
        sizeId: asString(row.sizeId),
        serviceId: asString(row.serviceId),
        addonIds: asStringArray(row.addonIds),
        soil: typeof row.soil === 'string' ? row.soil : null,
        petHair: row.petHair === true,
        petHairDeclined: row.petHairDeclined === true,
        ...(year != null ? { year } : {}),
        ...(make ? { make } : {}),
        ...(model ? { model } : {}),
        ...(trim ? { trim } : {}),
        ...(line ? { yearMakeModelTrim: line } : {}),
      },
    ];
  });
}

function contactFrom(value: unknown): DraftWrite['contact'] {
  const row = asRecord(value);
  if (!row) return null;
  return {
    firstName: asString(row.firstName),
    lastName: asString(row.lastName),
    email: asString(row.email),
    phone: asString(row.phone),
    addressLine1: asString(row.addressLine1),
    city: asString(row.city),
    smsConsent: row.smsConsent === true,
  };
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return errorBody('forbidden', 403);
  if (!rateLimit(clientKey(req, 'drafts'), 30)) return errorBody('rate_limited', 429);
  const body = asRecord(await readJson(req));
  if (!body) return errorBody('invalid', 400);
  const cents = (value: unknown): number | null =>
    typeof value === 'number' && Number.isInteger(value) ? value : null;
  const result = await saveBookingDraft({
    draftId: asString(body.draftId) || undefined,
    resumeToken: asString(body.resumeToken) || undefined,
    write: {
      sessionId: asString(body.sessionId),
      zip: asString(body.zip),
      vehicles: vehiclesFrom(body.vehicles),
      travelFeeCents: cents(body.travelFeeCents),
      travelPending: body.travelPending !== false,
      estimatedValueCents: cents(body.estimatedValueCents),
      discountCents: cents(body.discountCents) ?? 0,
      lastCompletedStep: asString(body.lastCompletedStep) || 'Cart',
      contactSubmitted: body.contactSubmitted === true,
      followUpConsent: body.followUpConsent === true,
      contact: contactFrom(body.contact),
    },
  });
  if (!result.ok) return errorBody(result.error === 'closed' ? 'not_bookable' : 'not_found', 400);
  return NextResponse.json({
    draftId: result.draftId,
    resumeToken: result.resumeToken,
    resumePath: result.resumePath,
  });
}
