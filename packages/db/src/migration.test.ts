import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { assertStoreInvariants } from '@bam/booking-core';
import { createPgStore, createPool, type PgPool } from './server';
import { splitSql } from './sql';

const connectionString =
  process.env.DATABASE_URL_TEST ??
  'postgres://bam:bam_local_only@127.0.0.1:5432/bam_growth_engine_test';

const migrationsDir = path.join(import.meta.dirname, '../../../supabase/migrations');

async function canConnect(pool: PgPool): Promise<boolean> {
  try {
    await pool.query('SELECT 1');
    return true;
  } catch {
    return false;
  }
}

describe('postgres migrations', () => {
  let pool: PgPool;
  let ready = false;

  beforeAll(async () => {
    pool = createPool(connectionString);
    ready = await canConnect(pool);
    if (!ready) return;
    await pool.query('DROP SCHEMA IF EXISTS public CASCADE');
    await pool.query('CREATE SCHEMA public');
    const files = (await readdir(migrationsDir)).filter((file) => file.endsWith('.sql')).sort();
    for (const file of files) {
      const sql = await readFile(path.join(migrationsDir, file), 'utf8');
      for (const statement of splitSql(sql)) {
        try {
          await pool.query(statement);
        } catch (error) {
          throw new Error(
            `${file} failed on: ${statement.slice(0, 180)}\n${error instanceof Error ? error.message : error}`,
          );
        }
      }
    }
  });

  afterAll(async () => {
    if (pool) await pool.end();
  });

  it('enforces double-booking, idempotency, and webhook dedupe', async () => {
    if (!ready) return;
    await assertStoreInvariants(createPgStore(pool));
  });

  it('keeps gift-card balances non-negative and the ledger append-only', async () => {
    if (!ready) return;
    await expect(
      pool.query(
        `INSERT INTO gift_cards (code_hash, code_last4, original_cents, remaining_cents, status)
         VALUES ('abc', '1234', 1000, -1, 'active')`,
      ),
    ).rejects.toThrow(/check/i);

    const inserted = await pool.query(
      `INSERT INTO gift_cards (code_hash, code_last4, original_cents, remaining_cents, status)
       VALUES ('def', '5678', 1000, 1000, 'active')
       RETURNING id`,
    );
    const id = inserted.rows[0].id as string;
    await pool.query(
      `INSERT INTO gift_card_ledger (gift_card_id, entry_type, amount_cents)
       VALUES ($1, 'issue', 1000)`,
      [id],
    );
    await expect(
      pool.query('UPDATE gift_card_ledger SET amount_cents = 1 WHERE gift_card_id = $1', [id]),
    ).rejects.toThrow(/append-only/);

    await pool.query(
      `INSERT INTO gift_cards (code_hash, code_last4, original_cents, remaining_cents, status)
       VALUES ('race-hash', 'ZZZZ', 5000, 5000, 'active')`,
    );
    const first = await pool.query(`SELECT redeem_gift_card('race-hash', 4000, NULL)`);
    const second = await pool.query(`SELECT redeem_gift_card('race-hash', 4000, NULL)`);
    expect(first.rows[0].redeem_gift_card.applied).toBe(4000);
    expect(second.rows[0].redeem_gift_card.applied).toBe(1000);
    expect(second.rows[0].redeem_gift_card.remaining).toBe(0);
  });

  it('lets anon record a session and blocks anon from reading customers', async () => {
    if (!ready) return;
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('SET LOCAL ROLE anon');
      await expect(client.query('SELECT * FROM customers')).rejects.toThrow(/permission denied/i);
      await client.query('ROLLBACK');

      await client.query('BEGIN');
      await client.query('SET LOCAL ROLE anon');
      const id = randomUUID();
      const recorded = await client.query(
        `SELECT record_session($1, $2, $3, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL)`,
        [id, 'anon-test', 'https://localhost/'],
      );
      expect(recorded.rows[0].record_session).toBe(id);
      await client.query('ROLLBACK');
    } finally {
      client.release();
    }
  });
});
