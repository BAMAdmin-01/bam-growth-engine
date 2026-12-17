import { describe, expect, it } from 'vitest';
import { bookingDraftPolicy } from '../../db/src/catalog';
import {
  MemoryDraftRepository,
  acceptedDraftWrite,
  buildDraft,
  completeDraft,
  createResumeToken,
  draftsToPurge,
  hashResumeToken,
  markStaleDraftsAbandoned,
  optOutDraft,
  purgeExpiredBookingDrafts,
  resumeDecision,
  resumePath,
  type BookingDraft,
  type DraftWrite,
} from './drafts';

const write = (overrides: Partial<DraftWrite> = {}): DraftWrite => ({
  sessionId: 'session-1',
  zip: '40502',
  vehicles: [
    {
      sizeId: 'car',
      serviceId: 'svc-essentials',
      addonIds: [],
      soil: 'routine',
      petHair: true,
      petHairDeclined: true,
    },
  ],
  travelFeeCents: 0,
  travelPending: false,
  estimatedValueCents: 24900,
  discountCents: 0,
  lastCompletedStep: 'Cart',
  contactSubmitted: false,
  followUpConsent: true,
  contact: {
    firstName: 'Ada',
    lastName: 'Guest',
    email: 'ada@example.com',
    phone: '8595550100',
    addressLine1: '10 Elm Street',
    city: 'Lexington',
    smsConsent: false,
  },
  ...overrides,
});

function sample(now = new Date('2026-12-12T12:00:00.000Z')): BookingDraft {
  return buildDraft({
    existing: null,
    id: 'draft-1',
    tokenHash: hashResumeToken('opaque-token'),
    now,
    write: write({ contactSubmitted: true, lastCompletedStep: 'Contact' }),
  });
}

describe('saved booking progress', () => {
  it('keeps the resume link opaque and free of contact details', () => {
    const token = createResumeToken();
    expect(token).not.toContain('@');
    expect(token).not.toContain('40502');
    expect(resumePath(token)).toBe(`/book?resume=${encodeURIComponent(token)}`);
    expect(resumePath(token)).not.toMatch(/@|Elm|Ada/);
    expect(hashResumeToken(token)).not.toBe(token);
    expect(bookingDraftPolicy.resumeTtlDays).toBe(7);
    expect(bookingDraftPolicy.retentionDays).toBe(30);
    expect(bookingDraftPolicy.followUp.enabled).toBe(false);
  });

  it('does not keep contact details until the form is submitted, and never keeps access notes or card data', () => {
    const premature = acceptedDraftWrite(
      write({
        contactSubmitted: false,
        contact: {
          firstName: 'Ada',
          lastName: 'Guest',
          email: 'ada@example.com',
          phone: '8595550100',
          addressLine1: '10 Elm Street',
          city: 'Lexington',
          smsConsent: true,
        },
      }),
    );
    expect(premature.contact).toBeNull();
    expect(premature.followUpConsent).toBe(false);
    const leaked = {
      ...write({ contactSubmitted: true }),
      accessInstructions: 'gate 12',
      card: '4242424242424242',
      cvv: '123',
    };
    const saved = acceptedDraftWrite(leaked);
    const text = JSON.stringify(saved);
    expect(text).not.toContain('gate 12');
    expect(text).not.toContain('4242');
    expect(text).not.toContain('cvv');
    expect(saved.contact?.email).toBe('ada@example.com');
    expect(saved.followUpConsent).toBe(true);
  });

  it('restores a live saved booking and rejects expired, finished, and opted-out links', () => {
    const now = new Date('2026-12-12T12:00:00.000Z');
    const draft = sample(now);
    expect(resumeDecision(draft, now).ok).toBe(true);
    const later = new Date('2026-12-20T12:00:00.000Z');
    expect(resumeDecision(draft, later)).toEqual({ ok: false, reason: 'expired' });
    expect(resumeDecision(completeDraft(draft, now), now)).toEqual({
      ok: false,
      reason: 'completed',
    });
    const opted = optOutDraft(draft, now);
    expect(opted.contact).toBeNull();
    expect(opted.followUpConsent).toBe(false);
    expect(resumeDecision(opted, now)).toEqual({ ok: false, reason: 'opted_out' });
    expect(resumeDecision(null, now)).toEqual({ ok: false, reason: 'missing' });
  });

  it('purges past the retention window and deletes a single saved booking', async () => {
    const now = new Date('2026-12-12T12:00:00.000Z');
    const repository = new MemoryDraftRepository();
    const fresh = sample(now);
    const old = {
      ...sample(now),
      id: 'draft-old',
      retentionUntil: '2026-12-01T00:00:00.000Z',
    };
    await repository.upsert(fresh);
    await repository.upsert(old);
    expect(draftsToPurge(await repository.list(), now).map((item) => item.id)).toEqual([
      'draft-old',
    ]);
    expect(await purgeExpiredBookingDrafts(repository, now)).toEqual(['draft-old']);
    expect(await repository.getById('draft-old')).toBeNull();
    expect(await repository.getById('draft-1')).not.toBeNull();
    expect(await deleteFlow(repository, 'draft-1')).toBe(true);
    expect(await repository.list()).toEqual([]);
  });

  it('marks a consented unfinished booking abandoned after the delay', () => {
    const savedAt = new Date('2026-12-12T12:00:00.000Z');
    const draft = sample(savedAt);
    const soon = new Date('2026-12-12T12:30:00.000Z');
    expect(markStaleDraftsAbandoned([draft], soon, 60)[0]?.status).toBe('in_progress');
    const later = new Date('2026-12-12T14:00:00.000Z');
    expect(markStaleDraftsAbandoned([draft], later, 60)[0]?.status).toBe('abandoned');
    const noConsent = { ...draft, followUpConsent: false };
    expect(markStaleDraftsAbandoned([noConsent], later, 60)[0]?.status).toBe('in_progress');
  });
});

async function deleteFlow(repository: MemoryDraftRepository, id: string): Promise<boolean> {
  return repository.deleteBookingDraft(id);
}
