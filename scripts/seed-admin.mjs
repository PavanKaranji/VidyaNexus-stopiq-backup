import fs from 'node:fs';
import readline from 'node:readline/promises';
import {stdin as input, stdout as output} from 'node:process';
import pg from 'pg';
import {verifiedDatabaseConfig} from '../server/neon-api/src/database_config.js';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {hashPassword} = require('../server/neon-api/src/passwords');

const {Pool} = pg;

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

async function questionHidden(rl, prompt) {
  const mutableOutput = output;
  const originalWrite = mutableOutput.write;
  mutableOutput.write = function writeHidden(chunk, encoding, callback) {
    if (String(chunk).includes(prompt)) {
      return originalWrite.call(this, chunk, encoding, callback);
    }
    return true;
  };
  try {
    const answer = await rl.question(prompt);
    originalWrite.call(mutableOutput, '\n');
    return answer;
  } finally {
    mutableOutput.write = originalWrite;
  }
}

const env = {...readEnvFile('.env.local'), ...process.env};
const databaseUrl = env.DATABASE_URL_DIRECT ?? env.DATABASE_URL;
if (!databaseUrl) {
  console.error('DATABASE_URL_DIRECT or DATABASE_URL is required.');
  process.exit(2);
}

const rl = readline.createInterface({input, output});
try {
  const email = String(await rl.question('Admin email: ')).trim().toLowerCase();
  const name = String(await rl.question('Admin name: ')).trim() || 'Platform Admin';
  const password = await questionHidden(rl, 'Admin password: ');
  const confirm = await questionHidden(rl, 'Confirm password: ');
  if (password !== confirm) {
    throw new Error('Passwords do not match.');
  }
  const passwordHash = await hashPassword(password);

  const pool = new Pool({
    ...verifiedDatabaseConfig(databaseUrl),
    max: 1,
  });
  try {
    const result = await pool.query(
      `
        insert into users (
          organization_id,
          branch_id,
          name,
          email,
          phone,
          role,
          password_hash,
          password_hash_algorithm,
          password_set_at,
          requires_password_setup,
          password_reset_required,
          is_active,
          created_at,
          updated_at
        ) values (
          null,
          null,
          $1,
          $2,
          null,
          'platform_admin',
          $3,
          'argon2id',
          now(),
          false,
          false,
          true,
          now(),
          now()
        )
        on conflict ((lower(email))) do update
        set name = excluded.name,
            role = 'platform_admin',
            password_hash = excluded.password_hash,
            password_hash_algorithm = 'argon2id',
            password_set_at = now(),
            requires_password_setup = false,
            password_reset_required = false,
            is_active = true,
            updated_at = now()
        returning id, email, role
      `,
      [name, email, passwordHash],
    );
    const user = result.rows[0];
    console.log(`Seeded ${user.role} user ${user.email} (${user.id}).`);
  } finally {
    await pool.end();
  }
} finally {
  rl.close();
}
