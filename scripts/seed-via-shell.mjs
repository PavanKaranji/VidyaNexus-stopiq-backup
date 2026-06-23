#!/usr/bin/env node
/**
 * Seed Data Connect via Firebase CLI's SQL grant  
 * Uses `firebase dataconnect:sql:grant` to get direct psql access, 
 * then runs SQL statements via the Data Connect SQL API.
 * 
 * Usage: node scripts/seed-via-shell.mjs
 */

import { execSync } from 'child_process';
import { readFileSync } from 'fs';

const SQL_FILE = new URL('./seed-data.sql', import.meta.url).pathname;

// Read SQL file
const sqlContent = readFileSync(SQL_FILE, 'utf-8');

// Split into individual statements (skip comments and empty lines)
const statements = sqlContent
  .split('\n')
  .filter(line => line.trim() && !line.trim().startsWith('--'))
  .join('\n')
  .split(';')
  .map(s => s.trim())
  .filter(s => s.length > 0);

console.log(`📦 Found ${statements.length} SQL statements to execute\n`);

// Check if the organization already exists (prior partial seed)
// First do a cleanup query
const CLEANUP_SQL = [
  "DELETE FROM events WHERE branch_id = 'b0000000-0000-0000-0000-000000000001'",
  "DELETE FROM holidays WHERE branch_id = 'b0000000-0000-0000-0000-000000000001'",
  "DELETE FROM fee_configs WHERE branch_id = 'b0000000-0000-0000-0000-000000000001'",
  "DELETE FROM students WHERE branch_id = 'b0000000-0000-0000-0000-000000000001'",
  "DELETE FROM staff WHERE user_id IN (SELECT id FROM users WHERE branch_id = 'b0000000-0000-0000-0000-000000000001')",
  "DELETE FROM classes WHERE branch_id = 'b0000000-0000-0000-0000-000000000001'",
  "DELETE FROM academic_years WHERE branch_id = 'b0000000-0000-0000-0000-000000000001'",
  "DELETE FROM users WHERE branch_id = 'b0000000-0000-0000-0000-000000000001'",
  "DELETE FROM branches WHERE id = 'b0000000-0000-0000-0000-000000000001'",
  "DELETE FROM organizations WHERE id = 'a0000000-0000-0000-0000-000000000001'",
];

console.log('🧹 Cleaning up any existing seed data...');
for (const sql of CLEANUP_SQL) {
  try {
    execSync(`firebase dataconnect:sql:shell --project vidya-nexus-dev --service vidya-nexus-dev-2-service <<< "${sql};"`, 
      { encoding: 'utf-8', stdio: 'pipe', timeout: 30000 });
  } catch { /* ignore cleanup errors */ }
}

console.log('\n🌱 Inserting seed data...\n');

let success = 0;
let failed = 0;
for (let i = 0; i < statements.length; i++) {
  const sql = statements[i];
  const preview = sql.substring(0, 80).replace(/\n/g, ' ');
  try {
    // Use heredoc to pipe SQL to the shell
    execSync(
      `echo "${sql.replace(/"/g, '\\"')};" | firebase dataconnect:sql:shell --project vidya-nexus-dev --service vidya-nexus-dev-2-service`,
      { encoding: 'utf-8', stdio: 'pipe', timeout: 30000 }
    );
    success++;
    console.log(`  ✓ [${i+1}/${statements.length}] ${preview}...`);
  } catch (err) {
    failed++;
    console.error(`  ✗ [${i+1}/${statements.length}] ${preview}...`);
    console.error(`    Error: ${err.stderr?.substring(0, 200) || err.message}`);
  }
}

console.log(`\n✅ Done! ${success} succeeded, ${failed} failed out of ${statements.length} total`);
