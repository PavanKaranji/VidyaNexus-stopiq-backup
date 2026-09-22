import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import {verifiedDatabaseConfig} from '../server/neon-api/src/database_config.js';

const {Pool} = pg;
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIGRATIONS_DIR = path.join(ROOT, 'server/neon-api/migrations');

function readEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const env = {};
  for (const raw of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx < 0) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    env[key] = value;
  }
  return env;
}

const env = {...(process.env.NODE_ENV === 'production' ? {} : readEnvFile(path.join(ROOT, '.env.local'))), ...process.env};
const connectionString = env.DATABASE_URL_DIRECT;

if (!connectionString) {
  console.error('DATABASE_URL_DIRECT is required to apply Neon migrations.');
  process.exit(2);
}

const migrations = fs.readdirSync(MIGRATIONS_DIR)
  .filter((name) => /^\d+.*\.sql$/.test(name))
  .sort();
const onlyIndex = process.argv.indexOf('--only');
const only = onlyIndex < 0 ? null : process.argv[onlyIndex + 1];
if (onlyIndex >= 0 && (!only || !migrations.includes(only))) {
  throw new Error('--only must name an existing tracked SQL migration.');
}

const pool = new Pool({
  ...verifiedDatabaseConfig(connectionString),
  max: 1,
  connectionTimeoutMillis: 10000,
});

try {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.schema_migrations (
        id text PRIMARY KEY,
        applied_at timestamptz NOT NULL DEFAULT now()
      )
    `);

    for (const file of migrations) {
      const applied = await client.query('SELECT 1 FROM public.schema_migrations WHERE id = $1', [file]);
      if (applied.rowCount) {
        console.log(`skip ${file}`);
        continue;
      }
      if (only && file !== only) {
        if (file < only) throw new Error(`Apply prerequisite ${file} before ${only}.`);
        continue;
      }
      const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), 'utf8');
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('INSERT INTO public.schema_migrations (id) VALUES ($1)', [file]);
        await client.query('COMMIT');
        console.log(`applied ${file}`);
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      }
    }
  } finally {
    client.release();
  }
} finally {
  await pool.end();
}
