/**
 * Abandoned-booking sync for GoHighLevel.
 * Live HTTP is refused unless production is exactly true and the write flag is on.
 * Staging records a dry run and does not call the transport.
 */

export interface AbandonedSyncDraft {
  id: string;
  followUpConsent: boolean;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  estimatedValueCents: number | null;
  lastCompletedStep: string;
  recoveryPath: string;
  vehicleCount: number;
}

export interface GhlDirectory {
  contacts: Map<string, string>;
  opportunities: Map<string, string>;
  stopped: Set<string>;
  transportCalls: number;
  records: Array<{
    draftId: string;
    action: 'upsert' | 'stop';
    mode: 'dry_run' | 'live';
    sent: boolean;
    duplicateContact: boolean;
    duplicateOpportunity: boolean;
  }>;
}

export function createGhlDirectory(): GhlDirectory {
  return {
    contacts: new Map(),
    opportunities: new Map(),
    stopped: new Set(),
    transportCalls: 0,
    records: [],
  };
}

export function ghlLiveAllowed(input: { production: boolean; ghlWriteEnabled: boolean }): boolean {
  return input.production === true && input.ghlWriteEnabled === true;
}

function contactKey(email: string, phone: string): string {
  const mail = email.trim().toLowerCase();
  const digits = phone.replace(/\D/g, '');
  const ten = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
  return mail || ten;
}

export function syncAbandonedBooking(input: {
  production: boolean;
  ghlWriteEnabled: boolean;
  workflowEnabled: boolean;
  draft: AbandonedSyncDraft;
  directory: GhlDirectory;
  transport?: () => Promise<void>;
}): { skipped: 'no_consent' | 'workflow_off' | null; mode: 'dry_run' | 'live'; sent: boolean } {
  if (!input.workflowEnabled || !input.draft.followUpConsent) {
    return {
      skipped: input.draft.followUpConsent ? 'workflow_off' : 'no_consent',
      mode: 'dry_run',
      sent: false,
    };
  }
  const live = ghlLiveAllowed(input);
  const key = contactKey(input.draft.email, input.draft.phone);
  const existingContact = key ? input.directory.contacts.get(key) : undefined;
  const contactId = existingContact ?? `contact_${input.draft.id}`;
  if (key) input.directory.contacts.set(key, contactId);
  const existingOpportunity = input.directory.opportunities.get(input.draft.id);
  const opportunityId = existingOpportunity ?? `opp_${input.draft.id}`;
  input.directory.opportunities.set(input.draft.id, opportunityId);
  if (live && input.transport) {
    input.directory.transportCalls += 1;
    void input.transport();
  }
  input.directory.records.push({
    draftId: input.draft.id,
    action: 'upsert',
    mode: live ? 'live' : 'dry_run',
    sent: live,
    duplicateContact: Boolean(existingContact),
    duplicateOpportunity: Boolean(existingOpportunity),
  });
  return { skipped: null, mode: live ? 'live' : 'dry_run', sent: live };
}

export function stopAbandonedBooking(input: {
  production: boolean;
  ghlWriteEnabled: boolean;
  draftId: string;
  reason: 'completed' | 'opted_out';
  directory: GhlDirectory;
  transport?: () => Promise<void>;
}): { mode: 'dry_run' | 'live'; sent: boolean; stopped: boolean } {
  const live = ghlLiveAllowed(input);
  input.directory.stopped.add(input.draftId);
  if (live && input.transport) {
    input.directory.transportCalls += 1;
    void input.transport();
  }
  input.directory.records.push({
    draftId: input.draftId,
    action: 'stop',
    mode: live ? 'live' : 'dry_run',
    sent: live,
    duplicateContact: false,
    duplicateOpportunity: input.directory.opportunities.has(input.draftId),
  });
  return { mode: live ? 'live' : 'dry_run', sent: live, stopped: true };
}
