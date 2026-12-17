import { createHash, randomBytes } from 'node:crypto';
import { bookingDraftPolicy } from '../../db/src/catalog';

export const draftStatuses = [
  'in_progress',
  'abandoned',
  'recovered',
  'completed',
  'opted_out',
  'expired',
] as const;

export type DraftStatus = (typeof draftStatuses)[number];

export interface DraftVehicle {
  sizeId: string;
  serviceId: string;
  addonIds: string[];
  soil: string | null;
  petHair: boolean;
  petHairDeclined: boolean;
  year?: number | null;
  make?: string;
  model?: string;
  trim?: string;
  /** Year, make, model, and trim in one string for the shop's Vehicle field. */
  yearMakeModelTrim?: string;
}

/** Contact saved only after the customer submits the form. No access notes. No payment fields. */
export interface DraftContact {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  city: string;
  smsConsent: boolean;
}

export interface BookingDraft {
  id: string;
  status: DraftStatus;
  sessionId: string;
  resumeTokenHash: string;
  expiresAt: string;
  retentionUntil: string;
  createdAt: string;
  updatedAt: string;
  consentAt: string | null;
  followUpConsent: boolean;
  lastCompletedStep: string;
  zip: string;
  vehicles: DraftVehicle[];
  travelFeeCents: number | null;
  travelPending: boolean;
  estimatedValueCents: number | null;
  discountCents: number;
  contact: DraftContact | null;
}

export interface DraftWrite {
  sessionId: string;
  zip: string;
  vehicles: DraftVehicle[];
  travelFeeCents: number | null;
  travelPending: boolean;
  estimatedValueCents: number | null;
  discountCents: number;
  lastCompletedStep: string;
  /** True only for an explicit contact-form submit. */
  contactSubmitted: boolean;
  followUpConsent: boolean;
  contact: Partial<DraftContact> | null;
}

const forbiddenKey = /access|card|cvv|cvc|pan|secret|password|clientsecret|payment|stripe/i;

export function createResumeToken(): string {
  return randomBytes(32).toString('base64url');
}

export function hashResumeToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export function resumePath(token: string): string {
  return `/book?resume=${encodeURIComponent(token)}`;
}

export function addDays(now: Date, days: number): string {
  return new Date(now.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
}

function pickContact(input: Partial<DraftContact> | null): DraftContact | null {
  if (!input) return null;
  const contact: DraftContact = {
    firstName: String(input.firstName ?? ''),
    lastName: String(input.lastName ?? ''),
    email: String(input.email ?? ''),
    phone: String(input.phone ?? ''),
    addressLine1: String(input.addressLine1 ?? ''),
    city: String(input.city ?? ''),
    smsConsent: input.smsConsent === true,
  };
  if (!contact.email && !contact.phone && !contact.firstName) return null;
  return contact;
}

/** Drops unsubmitted contact details and anything that must never be stored on a saved booking. */
export function acceptedDraftWrite(input: DraftWrite): {
  vehicles: DraftVehicle[];
  contact: DraftContact | null;
  followUpConsent: boolean;
} {
  const vehicles = input.vehicles.map((vehicle) => ({
    sizeId: vehicle.sizeId,
    serviceId: vehicle.serviceId,
    addonIds: [...vehicle.addonIds],
    soil: vehicle.soil,
    petHair: vehicle.petHair === true,
    petHairDeclined: vehicle.petHairDeclined === true,
  }));
  const contact = input.contactSubmitted ? pickContact(input.contact) : null;
  return {
    vehicles,
    contact,
    followUpConsent: Boolean(contact && input.followUpConsent),
  };
}

export function draftContainsForbiddenMaterial(value: unknown): boolean {
  const text = JSON.stringify(value);
  if (forbiddenKey.test(text)) return true;
  return false;
}

export function resumeDecision(
  draft: BookingDraft | null,
  now: Date,
):
  | { ok: true; draft: BookingDraft }
  | { ok: false; reason: 'missing' | 'expired' | 'completed' | 'opted_out' } {
  if (!draft) return { ok: false, reason: 'missing' };
  if (draft.status === 'completed') return { ok: false, reason: 'completed' };
  if (draft.status === 'opted_out') return { ok: false, reason: 'opted_out' };
  if (draft.status === 'expired' || Date.parse(draft.expiresAt) <= now.getTime()) {
    return { ok: false, reason: 'expired' };
  }
  return { ok: true, draft };
}

export function withRecovery(draft: BookingDraft, now: Date): BookingDraft {
  return { ...draft, status: 'recovered', updatedAt: now.toISOString() };
}

export function optOutDraft(draft: BookingDraft, now: Date): BookingDraft {
  return {
    ...draft,
    status: 'opted_out',
    followUpConsent: false,
    contact: null,
    updatedAt: now.toISOString(),
  };
}

export function completeDraft(draft: BookingDraft, now: Date): BookingDraft {
  return {
    ...draft,
    status: 'completed',
    followUpConsent: false,
    updatedAt: now.toISOString(),
  };
}

export function markStaleDraftsAbandoned(
  drafts: BookingDraft[],
  now: Date,
  delayMinutes: number,
): BookingDraft[] {
  const cutoff = now.getTime() - delayMinutes * 60 * 1000;
  return drafts.map((draft) => {
    if (draft.status !== 'in_progress' || !draft.contact || !draft.followUpConsent) return draft;
    if (Date.parse(draft.updatedAt) > cutoff) return draft;
    return { ...draft, status: 'abandoned', updatedAt: now.toISOString() };
  });
}

export function draftsToPurge(drafts: BookingDraft[], now: Date): BookingDraft[] {
  return drafts.filter((draft) => Date.parse(draft.retentionUntil) <= now.getTime());
}

export function buildDraft(input: {
  existing: BookingDraft | null;
  id: string;
  tokenHash: string;
  now: Date;
  write: DraftWrite;
  policy?: { resumeTtlDays: number; retentionDays: number };
}): BookingDraft {
  const policy = input.policy ?? bookingDraftPolicy;
  const accepted = acceptedDraftWrite(input.write);
  const nowIso = input.now.toISOString();
  const previous = input.existing;
  return {
    id: input.id,
    status: previous?.status === 'recovered' ? 'recovered' : 'in_progress',
    sessionId: input.write.sessionId,
    resumeTokenHash: input.tokenHash,
    expiresAt: previous?.expiresAt ?? addDays(input.now, policy.resumeTtlDays),
    retentionUntil: previous?.retentionUntil ?? addDays(input.now, policy.retentionDays),
    createdAt: previous?.createdAt ?? nowIso,
    updatedAt: nowIso,
    consentAt: accepted.followUpConsent
      ? (previous?.consentAt ?? nowIso)
      : (previous?.consentAt ?? null),
    followUpConsent: accepted.followUpConsent,
    lastCompletedStep: input.write.lastCompletedStep,
    zip: input.write.zip,
    vehicles: accepted.vehicles,
    travelFeeCents: input.write.travelFeeCents,
    travelPending: input.write.travelPending,
    estimatedValueCents: input.write.estimatedValueCents,
    discountCents: input.write.discountCents,
    contact: accepted.contact,
  };
}

export interface DraftRepository {
  upsert(draft: BookingDraft): Promise<void>;
  getById(id: string): Promise<BookingDraft | null>;
  getByTokenHash(hash: string): Promise<BookingDraft | null>;
  deleteBookingDraft(id: string): Promise<boolean>;
  list(): Promise<BookingDraft[]>;
}

export class MemoryDraftRepository implements DraftRepository {
  private readonly byId = new Map<string, BookingDraft>();

  async upsert(draft: BookingDraft): Promise<void> {
    this.byId.set(draft.id, structuredClone(draft));
  }

  async getById(id: string): Promise<BookingDraft | null> {
    const found = this.byId.get(id);
    return found ? structuredClone(found) : null;
  }

  async getByTokenHash(hash: string): Promise<BookingDraft | null> {
    for (const draft of this.byId.values()) {
      if (draft.resumeTokenHash === hash) return structuredClone(draft);
    }
    return null;
  }

  async deleteBookingDraft(id: string): Promise<boolean> {
    return this.byId.delete(id);
  }

  async list(): Promise<BookingDraft[]> {
    return [...this.byId.values()].map((draft) => structuredClone(draft));
  }
}

export async function purgeExpiredBookingDrafts(
  repository: DraftRepository,
  now: Date,
): Promise<string[]> {
  const doomed = draftsToPurge(await repository.list(), now);
  const removed: string[] = [];
  for (const draft of doomed) {
    if (await repository.deleteBookingDraft(draft.id)) removed.push(draft.id);
  }
  return removed;
}
