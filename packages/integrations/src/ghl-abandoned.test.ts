import { describe, expect, it } from 'vitest';
import {
  createGhlDirectory,
  ghlLiveAllowed,
  stopAbandonedBooking,
  syncAbandonedBooking,
  type AbandonedSyncDraft,
} from './ghl-abandoned';

const draft: AbandonedSyncDraft = {
  id: 'draft-1',
  followUpConsent: true,
  email: 'Ada@Example.com',
  phone: '(859) 555-0100',
  firstName: 'Ada',
  lastName: 'Guest',
  estimatedValueCents: 56310,
  lastCompletedStep: 'Contact',
  recoveryPath: '/book?resume=opaque',
  vehicleCount: 2,
};

describe('GoHighLevel abandoned booking sync', () => {
  it('dedupes contacts by email or phone and opportunities by the saved booking id', () => {
    const directory = createGhlDirectory();
    const first = syncAbandonedBooking({
      production: false,
      ghlWriteEnabled: true,
      workflowEnabled: true,
      draft,
      directory,
    });
    const second = syncAbandonedBooking({
      production: false,
      ghlWriteEnabled: true,
      workflowEnabled: true,
      draft: { ...draft, phone: '8595550100' },
      directory,
    });
    const other = syncAbandonedBooking({
      production: false,
      ghlWriteEnabled: true,
      workflowEnabled: true,
      draft: { ...draft, id: 'draft-2', email: 'ada@example.com' },
      directory,
    });
    expect(first.mode).toBe('dry_run');
    expect(first.sent).toBe(false);
    expect(second.sent).toBe(false);
    expect(directory.contacts.size).toBe(1);
    expect(directory.records[1]?.duplicateContact).toBe(true);
    expect(directory.records[1]?.duplicateOpportunity).toBe(true);
    expect(directory.records[2]?.duplicateContact).toBe(true);
    expect(directory.records[2]?.duplicateOpportunity).toBe(false);
    expect(other.sent).toBe(false);
  });

  it('does not call the network on staging even when the write flag is on', () => {
    const directory = createGhlDirectory();
    let called = false;
    const result = syncAbandonedBooking({
      production: false,
      ghlWriteEnabled: true,
      workflowEnabled: true,
      draft,
      directory,
      transport: async () => {
        called = true;
      },
    });
    expect(ghlLiveAllowed({ production: false, ghlWriteEnabled: true })).toBe(false);
    expect(ghlLiveAllowed({ production: true, ghlWriteEnabled: false })).toBe(false);
    expect(ghlLiveAllowed({ production: true, ghlWriteEnabled: true })).toBe(true);
    expect(result).toMatchObject({ mode: 'dry_run', sent: false, skipped: null });
    expect(called).toBe(false);
    expect(directory.transportCalls).toBe(0);
  });

  it('does not start follow-up without consent, and stops on completion or opt-out', () => {
    const directory = createGhlDirectory();
    const refused = syncAbandonedBooking({
      production: true,
      ghlWriteEnabled: true,
      workflowEnabled: true,
      draft: { ...draft, followUpConsent: false },
      directory,
      transport: async () => {
        throw new Error('should not send');
      },
    });
    expect(refused.skipped).toBe('no_consent');
    expect(directory.opportunities.size).toBe(0);
    syncAbandonedBooking({
      production: false,
      ghlWriteEnabled: false,
      workflowEnabled: true,
      draft,
      directory,
    });
    const completed = stopAbandonedBooking({
      production: false,
      ghlWriteEnabled: true,
      draftId: 'draft-1',
      reason: 'completed',
      directory,
      transport: async () => {
        throw new Error('should not send');
      },
    });
    const opted = stopAbandonedBooking({
      production: false,
      ghlWriteEnabled: true,
      draftId: 'draft-1',
      reason: 'opted_out',
      directory,
    });
    expect(completed.stopped).toBe(true);
    expect(completed.sent).toBe(false);
    expect(opted.stopped).toBe(true);
    expect(directory.stopped.has('draft-1')).toBe(true);
    expect(directory.transportCalls).toBe(0);
  });
});
