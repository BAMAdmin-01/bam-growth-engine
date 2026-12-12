import { randomUUID } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { bookingDraftPolicy } from '@bam/db/catalog';
import { createPgDraftRepository } from '@bam/db/drafts';
import { createPool } from '@bam/db/server';
import {
  MemoryDraftRepository,
  buildDraft,
  completeDraft,
  createResumeToken,
  hashResumeToken,
  optOutDraft,
  purgeExpiredBookingDrafts,
  resumeDecision,
  resumePath,
  withRecovery,
  type BookingDraft,
  type DraftRepository,
  type DraftWrite,
} from '@bam/booking-core/drafts';
import {
  createGhlDirectory,
  readFlags,
  stopAbandonedBooking,
  syncAbandonedBooking,
  type GhlDirectory,
} from '@bam/integrations';
import { isProduction } from './env';

const globalDrafts = globalThis as {
  __bamDrafts?: DraftRepository;
  __bamGhl?: GhlDirectory;
};

function localDatabase(url: string | undefined): boolean {
  if (!url) return false;
  try {
    const host = new URL(url).hostname;
    return host === 'localhost' || host === '127.0.0.1';
  } catch {
    return false;
  }
}

function supabaseDrafts(): DraftRepository | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
  if (!url.startsWith('https://') || key.length <= 20) return null;
  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const rpc = async <T>(fn: string, args: Record<string, unknown>): Promise<T> => {
    const { data, error } = await client.rpc(fn, args);
    if (error) throw new Error(error.message);
    return data as T;
  };
  return {
    async upsert(draft) {
      await rpc('upsert_booking_draft', {
        p_id: draft.id,
        p_resume_token_hash: draft.resumeTokenHash,
        p_retention_until: draft.retentionUntil,
        p_document: draft,
      });
    },
    async getById(id) {
      return rpc<BookingDraft | null>('get_booking_draft', { p_id: id });
    },
    async getByTokenHash(hash) {
      return rpc<BookingDraft | null>('get_booking_draft_by_hash', { p_resume_token_hash: hash });
    },
    async deleteBookingDraft(id) {
      return rpc<boolean>('delete_booking_draft', { p_id: id });
    },
    async list() {
      const rows = await rpc<BookingDraft[] | null>('list_booking_drafts', {});
      return rows ?? [];
    },
  };
}

export function getDraftRepository(): DraftRepository {
  if (!globalDrafts.__bamDrafts) {
    const databaseUrl = process.env.DATABASE_URL;
    const supabase = supabaseDrafts();
    if (localDatabase(databaseUrl) && databaseUrl) {
      globalDrafts.__bamDrafts = createPgDraftRepository(createPool(databaseUrl));
    } else if (supabase) {
      globalDrafts.__bamDrafts = supabase;
    } else {
      globalDrafts.__bamDrafts = new MemoryDraftRepository();
    }
  }
  return globalDrafts.__bamDrafts;
}

export function getGhlDirectory(): GhlDirectory {
  if (!globalDrafts.__bamGhl) globalDrafts.__bamGhl = createGhlDirectory();
  return globalDrafts.__bamGhl;
}

function syncIfConsented(draft: BookingDraft, token: string): void {
  if (!draft.contact || !draft.followUpConsent) return;
  syncAbandonedBooking({
    production: isProduction(),
    ghlWriteEnabled: readFlags().ghlWriteEnabled,
    workflowEnabled: bookingDraftPolicy.followUp.enabled,
    directory: getGhlDirectory(),
    draft: {
      id: draft.id,
      followUpConsent: true,
      email: draft.contact.email,
      phone: draft.contact.phone,
      firstName: draft.contact.firstName,
      lastName: draft.contact.lastName,
      estimatedValueCents: draft.estimatedValueCents,
      lastCompletedStep: draft.lastCompletedStep,
      recoveryPath: resumePath(token),
      vehicleCount: draft.vehicles.length,
    },
  });
}

export async function saveBookingDraft(input: {
  draftId?: string;
  resumeToken?: string;
  write: DraftWrite;
  now?: Date;
}): Promise<
  | { ok: true; draftId: string; resumeToken: string; resumePath: string; draft: BookingDraft }
  | { ok: false; error: 'not_found' | 'closed' }
> {
  const repository = getDraftRepository();
  const now = input.now ?? new Date();
  let existing: BookingDraft | null = null;
  let token = input.resumeToken;
  if (input.draftId) {
    existing = await repository.getById(input.draftId);
    if (!existing || !token || existing.resumeTokenHash !== hashResumeToken(token)) {
      return { ok: false, error: 'not_found' };
    }
    if (existing.status === 'completed' || existing.status === 'opted_out') {
      return { ok: false, error: 'closed' };
    }
  } else {
    token = createResumeToken();
  }
  const draft = buildDraft({
    existing,
    id: existing?.id ?? randomUUID(),
    tokenHash: hashResumeToken(token),
    now,
    write: input.write,
    policy: bookingDraftPolicy,
  });
  await repository.upsert(draft);
  syncIfConsented(draft, token);
  return { ok: true, draftId: draft.id, resumeToken: token, resumePath: resumePath(token), draft };
}

export async function resumeBookingDraft(
  token: string,
  now = new Date(),
): Promise<
  | { ok: true; draft: BookingDraft }
  | { ok: false; error: 'missing' | 'expired' | 'completed' | 'opted_out' }
> {
  const repository = getDraftRepository();
  const decision = resumeDecision(await repository.getByTokenHash(hashResumeToken(token)), now);
  if (!decision.ok) return { ok: false, error: decision.reason };
  const restored = withRecovery(decision.draft, now);
  await repository.upsert(restored);
  return { ok: true, draft: restored };
}

export async function optOutBookingDraft(token: string, now = new Date()): Promise<boolean> {
  const repository = getDraftRepository();
  const existing = await repository.getByTokenHash(hashResumeToken(token));
  if (!existing) return false;
  const next = optOutDraft(existing, now);
  await repository.upsert(next);
  stopAbandonedBooking({
    production: isProduction(),
    ghlWriteEnabled: readFlags().ghlWriteEnabled,
    draftId: next.id,
    reason: 'opted_out',
    directory: getGhlDirectory(),
  });
  return true;
}

export async function completeBookingDraft(token: string, now = new Date()): Promise<boolean> {
  const repository = getDraftRepository();
  const existing = await repository.getByTokenHash(hashResumeToken(token));
  if (!existing) return false;
  const next = completeDraft(existing, now);
  await repository.upsert(next);
  stopAbandonedBooking({
    production: isProduction(),
    ghlWriteEnabled: readFlags().ghlWriteEnabled,
    draftId: next.id,
    reason: 'completed',
    directory: getGhlDirectory(),
  });
  return true;
}

export async function purgeBookingDrafts(now = new Date()): Promise<string[]> {
  return purgeExpiredBookingDrafts(getDraftRepository(), now);
}

export function publicDraft(draft: BookingDraft) {
  return {
    status: draft.status,
    lastCompletedStep: draft.lastCompletedStep,
    zip: draft.zip,
    vehicles: draft.vehicles,
    travelFeeCents: draft.travelFeeCents,
    travelPending: draft.travelPending,
    estimatedValueCents: draft.estimatedValueCents,
    discountCents: draft.discountCents,
    followUpConsent: draft.followUpConsent,
    contact: draft.contact,
  };
}
