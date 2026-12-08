import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import pg from 'pg';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error('Set DATABASE_URL to a Postgres on this computer, then run this again.');
  process.exit(1);
}

const host = new URL(databaseUrl).hostname;
if (host !== 'localhost' && host !== '127.0.0.1') {
  console.error(
    'Refusing to migrate a database that is not on this computer. For staging, open the Supabase SQL editor and run the files in supabase/migrations yourself.',
  );
  process.exit(1);
}

const { Client } = pg;
const client = new Client({ connectionString: databaseUrl });
await client.connect();

const dir = path.join(import.meta.dirname, '../supabase/migrations');
const files = (await readdir(dir)).filter((file) => file.endsWith('.sql')).sort();

function splitSql(sql) {
  const statements = [];
  let current = '';
  let i = 0;
  let dollar = null;
  while (i < sql.length) {
    if (dollar) {
      if (sql.startsWith(dollar, i)) {
        current += dollar;
        i += dollar.length;
        dollar = null;
        continue;
      }
      current += sql[i];
      i += 1;
      continue;
    }
    if (sql[i] === '-' && sql[i + 1] === '-') {
      const end = sql.indexOf('\n', i);
      i = end === -1 ? sql.length : end + 1;
      continue;
    }
    if (sql[i] === '$') {
      const match = /^\$[A-Za-z0-9_]*\$/.exec(sql.slice(i));
      if (match) {
        dollar = match[0];
        current += dollar;
        i += dollar.length;
        continue;
      }
    }
    if (sql[i] === ';') {
      if (current.trim()) statements.push(current.trim());
      current = '';
      i += 1;
      continue;
    }
    current += sql[i];
    i += 1;
  }
  if (current.trim()) statements.push(current.trim());
  return statements;
}

for (const file of files) {
  const sql = await readFile(path.join(dir, file), 'utf8');
  for (const statement of splitSql(sql)) {
    await client.query(statement);
  }
  console.log(`Applied ${file}`);
}

await client.end();
console.log('Local database is ready.');
