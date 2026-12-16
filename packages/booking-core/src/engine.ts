import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import type { AttributionState, ClickIds } from './attribution';
import { normalizeEmail, normalizePersonName, normalizePhone, normalizeZip } from './contact';
import {
  placeholderCheckoutAllowed,
  quoteSelection,
  quoteVisit,
  type CatalogService,
  type Quote,
  type SizeClassId,
  type VisitQuote,
} from './quote';
import type { BookedVehicle, BookingRecord, BookingStore } from './store';
import { modelRequiresQuote, resolveVehicleSize } from './model-size';
import { yearMakeModelTrim } from './vehicle-line';
import { generateWindows, rangesOverlap, visitWindows, type Schedule } from './time';

export const HOLD_TTL_MINUTES = 10;
/** The Pay step holds the slot for five minutes. The countdown uses this expiry. */
export const PAY_HOLD_MINUTES = 5;
export const PLACEHOLDER_TEST_DEPOSIT_CENTS = 100;
export const SMS_TEXT_VERSION = 'sms-v0-unreviewed';

export interface ServiceAreaZip {
  zip: string;
  city: string;
  confirmed: boolean;
}

export interface SafeBooking {
  id: string;
  status: BookingRecord['status'];
  serviceId: string;
  sizeClassId: SizeClassId;
  zip: string;
  windowStart: string;
  windowEnd: string;
  depositCents: number | null;
  depositStatus: string | null;
  placeholderDeposit: boolean;
  subtotalCents: number | null;
}

export interface EngineDeps {
  store: BookingStore;
  services: CatalogService[];
  areas: ServiceAreaZip[];
  schedule: Schedule;
  crewId: string;
  depositBasisPoints: number | null;
  /** Real deposit percent for display and tamper checks. 2500 = 25%. */
  displayDepositBasisPoints: number | null;
  /** 1000 = 10% off each vehicle after the highest-priced one. */
  multiVehicleDiscountBasisPoints: number;
  /** Online checkout cap. Defaults to 2. */
  maxOnlineVehicles?: number;
  /** Overlapping jobs the one crew can hold. Defaults to 1. */
  concurrentJobs?: number;
  production: boolean;
  allowPlaceholderCheckout: boolean;
  tokenSecret: string;
}

export interface ContactInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  smsConsent: boolean;
  addressLine1: string;
  city: string;
  /** Gate code, key location, or parking. Optional. Never log this value. */
  accessInstructions?: string;
  companyWebsite?: string;
}

function hashPayload(input: {
  serviceId: string;
  sizeClassId: string;
  addonIds: string[];
  vehicles: BookedVehicle[];
  zip: string;
  holdId: string;
  email: string;
  phone: string;
  accessNoteHash: string;
  travelFeeCents: number | null;
  travelPending: boolean;
}): string {
  return createHash('sha256')
    .update(
      JSON.stringify({
        ...input,
        addonIds: [...input.addonIds].sort(),
        vehicles: input.vehicles.map((vehicle) => ({
          ...vehicle,
          addonIds: [...vehicle.addonIds].sort(),
        })),
      }),
    )
    .digest('hex');
}

export function confirmationToken(secret: string, bookingId: string): string {
  return createHmac('sha256', secret).update(bookingId).digest('base64url');
}

function tokenHash(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export function tokenMatches(secret: string, bookingId: string, presented: string): boolean {
  const expected = confirmationToken(secret, bookingId);
  const a = Buffer.from(expected);
  const b = Buffer.from(presented);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function toSafeBooking(booking: BookingRecord): SafeBooking {
  return {
    id: booking.id,
    status: booking.status,
    serviceId: booking.serviceId,
    sizeClassId: booking.sizeClassId,
    zip: booking.zip,
    windowStart: booking.windowStart,
    windowEnd: booking.windowEnd,
    depositCents: booking.depositCents,
    depositStatus: booking.depositStatus,
    placeholderDeposit: booking.placeholderDeposit,
    subtotalCents: booking.subtotalCents,
  };
}

export class BookingEngine {
  constructor(private readonly deps: EngineDeps) {}

  lookupZip(zip: string): { zip: string; city: string; confirmed: boolean } | 'invalid' | null {
    const resolved = this.resolveZip(zip);
    if (resolved === 'invalid' || !resolved.listed || !resolved.city)
      return resolved === 'invalid' ? 'invalid' : null;
    return { zip: resolved.zip, city: resolved.city, confirmed: resolved.confirmed };
  }

  /**
   * Any valid ZIP can book. ZIPs outside the working list are soft-accepted
   * (`needsConfirmation`) because the exact list is not final.
   */
  private resolveZip(
    zip: string,
  ): { zip: string; city: string | null; listed: boolean; confirmed: boolean } | 'invalid' {
    const normalized = normalizeZip(zip);
    if (!normalized) return 'invalid';
    const match = this.deps.areas.find((area) => area.zip === normalized);
    if (!match) return { zip: normalized, city: null, listed: false, confirmed: false };
    return { zip: match.zip, city: match.city, listed: true, confirmed: match.confirmed };
  }

  private async openDays(now: Date, days?: number, durationMinutes?: number) {
    const schedule = {
      ...this.deps.schedule,
      horizonDays: days ?? this.deps.schedule.horizonDays,
    };
    await this.deps.store.expireHolds(now.toISOString());
    const from = now.toISOString();
    const to = new Date(now.getTime() + schedule.horizonDays * 86_400_000).toISOString();
    const blocking = await this.deps.store.listBlockingReservations(this.deps.crewId, from, to);
    const capacity = this.deps.concurrentJobs ?? 1;
    const windows = visitWindows(now, schedule, durationMinutes).map((window) => ({
      ...window,
      available:
        window.fits &&
        blocking.filter((reservation) => rangesOverlap(reservation, window)).length < capacity,
    }));
    const byDate = new Map<string, typeof windows>();
    for (const window of windows) {
      const list = byDate.get(window.date) ?? [];
      list.push(window);
      byDate.set(window.date, list);
    }
    return [...byDate.entries()].map(([date, dayWindows]) => ({ date, windows: dayWindows }));
  }

  async availability(input: { zip: string; now: Date; days?: number; durationMinutes?: number }) {
    const match = this.resolveZip(input.zip);
    if (match === 'invalid') return { ok: false as const, error: 'invalid_zip' as const };
    return {
      ok: true as const,
      inArea: true as const,
      listed: match.listed,
      needsConfirmation: !match.listed,
      confirmed: match.confirmed,
      city: match.city,
      days: await this.openDays(input.now, input.days, input.durationMinutes),
    };
  }

  async createHold(input: {
    sessionId: string;
    zip: string;
    serviceId: string;
    sizeClassId: SizeClassId;
    addonIds: string[];
    start: string;
    end: string;
    now: Date;
    durationMinutes?: number;
  }) {
    const selection = this.selectionQuote(input.serviceId, input.sizeClassId, input.addonIds);
    if (!selection) return { ok: false as const, error: 'unknown_service' as const };
    if (selection.quote.reasons.includes('addon_not_offered')) {
      return { ok: false as const, error: 'addon_not_offered' as const };
    }
    if (
      selection.quote.reasons.includes('service_not_bookable') ||
      selection.quote.reasons.includes('addon_not_bookable')
    ) {
      return { ok: false as const, error: 'not_bookable' as const };
    }
    const area = this.resolveZip(input.zip);
    if (area === 'invalid') return { ok: false as const, error: 'invalid_zip' as const };

    const offered = generateWindows(input.now, this.deps.schedule, input.durationMinutes);
    const match = offered.find(
      (window) =>
        window.start === new Date(input.start).toISOString() &&
        window.end === new Date(input.end).toISOString(),
    );
    if (!match) return { ok: false as const, error: 'window_not_offered' as const };

    const created = await this.deps.store.createHold({
      id: randomUUID(),
      crewId: this.deps.crewId,
      start: match.start,
      end: match.end,
      sessionId: input.sessionId,
      now: input.now.toISOString(),
      ttlMinutes: HOLD_TTL_MINUTES,
    });
    if (!created.ok) return created;
    return { ok: true as const, hold: created.hold, label: match.label, quote: selection.quote };
  }

  async releaseHold(holdId: string, sessionId: string, now: Date) {
    return this.deps.store.releaseHold(holdId, sessionId, now.toISOString());
  }

  async createBooking(input: {
    idempotencyKey: string;
    holdId: string;
    sessionId: string;
    serviceId: string;
    sizeClassId: SizeClassId;
    addonIds: string[];
    vehicles?: Array<{
      serviceId: string;
      sizeClassId: SizeClassId;
      addonIds: string[];
      petHairReported?: boolean;
      petHairDeclined?: boolean;
      year?: number;
      make?: string;
      model?: string;
      trim?: string;
    }>;
    zip: string;
    contact: ContactInput;
    attribution: AttributionState | null;
    now: Date;
    travelFeeCents?: number | null;
    travelPending?: boolean;
    /** Ignored as a price. Rejected when it disagrees with the catalog total. */
    claimedTotalCents?: number | null;
    /** Ignored as a charge. Rejected when it disagrees with the 25% calculation. */
    claimedDepositCents?: number | null;
  }) {
    if (input.contact.companyWebsite && input.contact.companyWebsite.trim() !== '') {
      return { ok: true as const, ignored: true as const };
    }
    if (!/^[0-9a-f-]{36}$/i.test(input.idempotencyKey)) {
      return { ok: false as const, error: 'invalid_idempotency_key' as const };
    }
    const requested = input.vehicles?.length
      ? input.vehicles
      : [
          {
            serviceId: input.serviceId,
            sizeClassId: input.sizeClassId,
            addonIds: input.addonIds,
          },
        ];
    const vehicleCap = this.deps.maxOnlineVehicles ?? 2;
    if (requested.length > vehicleCap) {
      return { ok: false as const, error: 'too_many_vehicles' as const };
    }
    if (
      requested.some((vehicle) =>
        modelRequiresQuote(vehicle.make ?? '', vehicle.model ?? '', vehicle.year ?? null),
      )
    ) {
      return { ok: false as const, error: 'quote_required' as const };
    }
    const quoted = this.visitQuote(
      requested,
      input.travelFeeCents ?? null,
      input.travelPending ?? false,
    );
    if (!quoted) return { ok: false as const, error: 'unknown_service' as const };
    const { quote, vehicles } = quoted;
    if (quote.reasons.includes('addon_not_offered')) {
      return { ok: false as const, error: 'addon_not_offered' as const, quote };
    }
    if (!quote.purchasable || quote.depositCents === null) {
      return { ok: false as const, error: 'not_purchasable' as const, quote };
    }
    if (input.claimedTotalCents != null && input.claimedTotalCents !== quote.totalCents) {
      return { ok: false as const, error: 'total_mismatch' as const, quote };
    }
    if (
      input.claimedDepositCents != null &&
      input.claimedDepositCents !== quote.calculatedDepositCents
    ) {
      return { ok: false as const, error: 'total_mismatch' as const, quote };
    }
    const area = this.resolveZip(input.zip);
    if (area === 'invalid') return { ok: false as const, error: 'invalid_zip' as const };
    const accessInstructions = (input.contact.accessInstructions ?? '').replace(/\s+/g, ' ').trim();
    if (accessInstructions.length > 400) {
      return { ok: false as const, error: 'invalid_contact' as const };
    }

    const firstName = normalizePersonName(input.contact.firstName);
    const lastName = normalizePersonName(input.contact.lastName);
    const email = normalizeEmail(input.contact.email);
    const phone = normalizePhone(input.contact.phone);
    const city = normalizePersonName(input.contact.city);
    const address = input.contact.addressLine1.trim();
    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !city ||
      address.length < 3 ||
      address.length > 120
    ) {
      return { ok: false as const, error: 'invalid_contact' as const };
    }

    const bookingId = randomUUID();
    const token = confirmationToken(this.deps.tokenSecret, bookingId);
    const created = await this.deps.store.createBooking({
      id: bookingId,
      idempotencyKey: input.idempotencyKey,
      payloadHash: hashPayload({
        serviceId: vehicles[0]?.serviceId ?? input.serviceId,
        sizeClassId: vehicles[0]?.sizeClassId ?? input.sizeClassId,
        addonIds: vehicles[0]?.addonIds ?? input.addonIds,
        vehicles,
        zip: area.zip,
        holdId: input.holdId,
        email,
        phone,
        accessNoteHash: createHash('sha256').update(accessInstructions).digest('hex'),
        travelFeeCents: quote.travelFeeCents,
        travelPending: quote.travelPending,
      }),
      holdId: input.holdId,
      sessionId: input.sessionId,
      now: input.now.toISOString(),
      ttlMinutes: PAY_HOLD_MINUTES,
      firstName,
      lastName,
      email,
      phone,
      smsConsent: input.contact.smsConsent,
      smsTextVersion: SMS_TEXT_VERSION,
      addressLine1: address,
      city,
      zip: area.zip,
      accessInstructions,
      serviceId: vehicles[0]?.serviceId ?? input.serviceId,
      sizeClassId: vehicles[0]?.sizeClassId ?? input.sizeClassId,
      addonIds: vehicles[0]?.addonIds ?? input.addonIds,
      vehicles,
      subtotalCents: quote.subtotalCents,
      depositCents: quote.depositCents,
      totalCents: quote.totalCents,
      placeholderDeposit: quote.placeholderDeposit,
      confirmationTokenHash: tokenHash(token),
      firstTouch: input.attribution?.first ?? null,
      lastTouch: input.attribution?.last ?? null,
    });
    if (!created.ok) return created;
    const returnedToken = confirmationToken(this.deps.tokenSecret, created.booking.id);
    const blocking = await this.deps.store.listBlockingReservations(
      this.deps.crewId,
      created.booking.windowStart,
      created.booking.windowEnd,
    );
    const reservation = blocking.find((item) => item.bookingId === created.booking.id);
    return {
      ok: true as const,
      ignored: false as const,
      reused: created.reused,
      booking: toSafeBooking(created.booking),
      confirmationToken: returnedToken,
      holdExpiresAt:
        reservation?.expiresAt ??
        new Date(input.now.getTime() + PAY_HOLD_MINUTES * 60_000).toISOString(),
      quote,
    };
  }

  depositIdempotencyKey(bookingId: string): string {
    return `dep_${bookingId}`;
  }

  async prepareDeposit(bookingId: string, presentedToken: string) {
    if (!tokenMatches(this.deps.tokenSecret, bookingId, presentedToken)) {
      return { ok: false as const, error: 'not_found' as const };
    }
    const booking = await this.deps.store.getBooking(bookingId);
    if (!booking || booking.depositCents === null) {
      return { ok: false as const, error: 'not_found' as const };
    }
    const now = new Date();
    await this.deps.store.expireHolds(now.toISOString());
    const blocking = await this.deps.store.listBlockingReservations(
      this.deps.crewId,
      booking.windowStart,
      booking.windowEnd,
    );
    if (!blocking.some((item) => item.bookingId === booking.id)) {
      return { ok: false as const, error: 'hold_expired' as const };
    }
    return {
      ok: true as const,
      booking,
      idempotencyKey: this.depositIdempotencyKey(booking.id),
      amountCents: booking.depositCents,
    };
  }

  async unpaidIntent(bookingId: string, presentedToken: string) {
    if (!tokenMatches(this.deps.tokenSecret, bookingId, presentedToken)) {
      return { ok: false as const, error: 'not_found' as const };
    }
    const booking = await this.deps.store.getBooking(bookingId);
    if (!booking) return { ok: false as const, error: 'not_found' as const };
    return { ok: true as const, paymentIntentId: booking.paymentIntentId };
  }

  async rememberDeposit(input: {
    bookingId: string;
    paymentIntentId: string;
    amountCents: number;
    now: Date;
  }) {
    return this.deps.store.recordDeposit({
      id: randomUUID(),
      bookingId: input.bookingId,
      idempotencyKey: this.depositIdempotencyKey(input.bookingId),
      paymentIntentId: input.paymentIntentId,
      amountCents: input.amountCents,
      now: input.now.toISOString(),
    });
  }

  async ingestStripeEvent(input: {
    eventId: string;
    type: string;
    paymentIntentId: string | null;
    amountCents: number | null;
    now: Date;
  }) {
    return this.deps.store.ingestStripeEvent({ ...input, now: input.now.toISOString() });
  }

  async readByToken(bookingId: string, presentedToken: string): Promise<SafeBooking | null> {
    if (!tokenMatches(this.deps.tokenSecret, bookingId, presentedToken)) return null;
    const booking = await this.deps.store.getBooking(bookingId);
    return booking ? toSafeBooking(booking) : null;
  }

  async readByEmail(bookingId: string, email: string): Promise<SafeBooking | null> {
    const normalized = normalizeEmail(email);
    if (!normalized) return null;
    const booking = await this.deps.store.getBooking(bookingId);
    if (!booking) return null;
    const stored = await this.deps.store.customerEmail(booking.customerId);
    if (stored !== normalized) return null;
    return toSafeBooking(booking);
  }

  async addWaitlist(input: { zip: string; email: string; companyWebsite?: string; now: Date }) {
    if (input.companyWebsite && input.companyWebsite.trim() !== '') {
      return { ok: true as const, ignored: true as const };
    }
    const zip = normalizeZip(input.zip);
    const email = normalizeEmail(input.email);
    if (!zip || !email) return { ok: false as const, error: 'invalid_contact' as const };
    await this.deps.store.addWaitlist({
      id: randomUUID(),
      zip,
      email,
      now: input.now.toISOString(),
    });
    return { ok: true as const, ignored: false as const };
  }

  private visitQuote(
    requested: Array<{
      serviceId: string;
      sizeClassId: SizeClassId;
      addonIds: string[];
      petHairReported?: boolean;
      petHairDeclined?: boolean;
      year?: number;
      make?: string;
      model?: string;
      trim?: string;
    }>,
    travelFeeCents: number | null,
    travelPending: boolean,
  ): { quote: VisitQuote; vehicles: BookedVehicle[] } | null {
    const priced: Array<{
      packageService: CatalogService;
      sizeClassId: SizeClassId;
      addons: CatalogService[];
    }> = [];
    const resolved = requested.map((vehicle) => ({
      vehicle,
      size: resolveVehicleSize(vehicle),
    }));
    for (const { vehicle, size } of resolved) {
      const packageService = this.deps.services.find((service) => service.id === vehicle.serviceId);
      if (!packageService) return null;
      const addons = vehicle.addonIds.map((id) =>
        this.deps.services.find((service) => service.id === id),
      );
      if (addons.some((addon) => !addon)) return null;
      priced.push({
        packageService,
        sizeClassId: size.sizeClassId,
        addons: addons.filter((addon): addon is CatalogService => Boolean(addon)),
      });
    }
    const quote = quoteVisit({
      vehicles: priced,
      travelFeeCents,
      travelPending,
      depositBasisPoints: this.deps.depositBasisPoints,
      displayDepositBasisPoints: this.deps.displayDepositBasisPoints,
      multiVehicleDiscountBasisPoints: this.deps.multiVehicleDiscountBasisPoints,
      placeholder: placeholderCheckoutAllowed({
        production: this.deps.production,
        allowFlag: this.deps.allowPlaceholderCheckout,
      })
        ? { enabled: true, amountCents: PLACEHOLDER_TEST_DEPOSIT_CENTS }
        : null,
    });
    const vehicles: BookedVehicle[] = resolved.map(({ vehicle, size }, index) => {
      const pricedVehicle = quote.vehicles[index];
      const line = yearMakeModelTrim(vehicle);
      return {
        serviceId: vehicle.serviceId,
        sizeClassId: size.sizeClassId,
        addonIds: vehicle.addonIds,
        petHairReported: vehicle.petHairReported === true,
        petHairDeclined: vehicle.petHairDeclined === true,
        ...(size.sizeReview ? { sizeReview: true, mappedSizeClassId: size.mappedSizeClassId } : {}),
        ...(vehicle.year != null ? { year: vehicle.year } : {}),
        ...(vehicle.make ? { make: vehicle.make } : {}),
        ...(vehicle.model ? { model: vehicle.model } : {}),
        ...(vehicle.trim ? { trim: vehicle.trim } : {}),
        ...(line ? { yearMakeModelTrim: line } : {}),
        subtotalCents: pricedVehicle?.subtotalCents ?? null,
        discountCents: pricedVehicle?.discountCents ?? 0,
        totalCents: pricedVehicle?.totalCents ?? null,
      };
    });
    return { quote, vehicles };
  }

  private selectionQuote(
    serviceId: string,
    sizeClassId: SizeClassId,
    addonIds: string[],
  ): { quote: Quote; packageService: CatalogService } | null {
    const packageService = this.deps.services.find((service) => service.id === serviceId);
    if (!packageService) return null;
    const addons = addonIds.map((id) => this.deps.services.find((service) => service.id === id));
    if (addons.some((addon) => !addon)) return null;
    const quote = quoteSelection({
      packageService,
      sizeClassId,
      addons: addons.filter((addon): addon is CatalogService => Boolean(addon)),
      depositBasisPoints: this.deps.depositBasisPoints,
      placeholder: placeholderCheckoutAllowed({
        production: this.deps.production,
        allowFlag: this.deps.allowPlaceholderCheckout,
      })
        ? { enabled: true, amountCents: PLACEHOLDER_TEST_DEPOSIT_CENTS }
        : null,
    });
    return { quote, packageService };
  }
}

export function touchesForBooking(state: AttributionState | null): {
  first: ClickIds | null;
  last: ClickIds | null;
} {
  if (!state) return { first: null, last: null };
  return { first: state.first, last: state.last };
}
