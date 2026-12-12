import type { BookingDraft, DraftRepository } from '@bam/booking-core/drafts';
import type { PgPool } from './server';

function asDraft(value: unknown): BookingDraft | null {
  if (!value || typeof value !== 'object') return null;
  return value as BookingDraft;
}

/** Postgres adapter. Supabase can call the same function names over RPC. */
export function createPgDraftRepository(pool: PgPool): DraftRepository {
  return {
    async upsert(draft) {
      await pool.query('SELECT upsert_booking_draft($1::uuid, $2, $3::timestamptz, $4::jsonb)', [
        draft.id,
        draft.resumeTokenHash,
        draft.retentionUntil,
        JSON.stringify(draft),
      ]);
    },
    async getById(id) {
      const result = await pool.query<{ document: unknown }>(
        'SELECT get_booking_draft($1::uuid) AS document',
        [id],
      );
      return asDraft(result.rows[0]?.document);
    },
    async getByTokenHash(hash) {
      const result = await pool.query<{ document: unknown }>(
        'SELECT get_booking_draft_by_hash($1) AS document',
        [hash],
      );
      return asDraft(result.rows[0]?.document);
    },
    async deleteBookingDraft(id) {
      const result = await pool.query<{ delete_booking_draft: boolean }>(
        'SELECT delete_booking_draft($1::uuid)',
        [id],
      );
      return result.rows[0]?.delete_booking_draft === true;
    },
    async list() {
      const result = await pool.query<{ list_booking_drafts: unknown }>(
        'SELECT list_booking_drafts()',
      );
      const rows = result.rows[0]?.list_booking_drafts;
      return Array.isArray(rows) ? rows.filter((item): item is BookingDraft => Boolean(item)) : [];
    },
  };
}
