import type { IntegrationFlags } from './flags';

export interface DispatchResult {
  status: 'skipped' | 'done' | 'dead';
  reason: string;
}

/**
 * Foundation worker. Flags default off, and even a flag that is on does not
 * open a network connection in this build. ADR 0005 and 0008.
 */
export function dispatchOutboxItem(
  item: { topic: string },
  flags: IntegrationFlags,
): DispatchResult {
  if (item.topic === 'urable.create_job') {
    if (!flags.urableWriteEnabled) return { status: 'skipped', reason: 'flag_off' };
    return { status: 'skipped', reason: 'outbound_not_in_this_build' };
  }
  if (item.topic === 'ghl.upsert_contact') {
    if (!flags.ghlWriteEnabled) return { status: 'skipped', reason: 'flag_off' };
    return { status: 'skipped', reason: 'outbound_not_in_this_build' };
  }
  if (item.topic === 'conversions.purchase') {
    const enabled = flags.googleAdsUploadEnabled || flags.metaCapiEnabled || flags.ga4MpEnabled;
    if (!enabled) return { status: 'skipped', reason: 'flag_off' };
    return { status: 'skipped', reason: 'outbound_not_in_this_build' };
  }
  if (item.topic.startsWith('qbo.')) {
    if (!flags.qboWriteEnabled) return { status: 'skipped', reason: 'flag_off' };
    return { status: 'skipped', reason: 'website_does_not_write_qbo' };
  }
  return { status: 'dead', reason: 'unknown_topic' };
}

/** Shape of a Urable field-job create. Not sent. Times are Unix milliseconds. */
export function buildUrableJobRequest(input: { bookingId: string; start: string; end: string }): {
  notes: string;
  start: number;
  end: number;
} {
  return {
    notes: `BAM booking #${input.bookingId}`,
    start: Date.parse(input.start),
    end: Date.parse(input.end),
  };
}
