#!/usr/bin/env node
/**
 * Backup de todas las tablas públicas de Supabase a archivos JSON.
 *
 * Uso:
 *   SUPABASE_URL=https://<proyecto>.supabase.co \
 *   SUPABASE_SERVICE_ROLE_KEY=eyJ... \
 *   node scripts/backup-supabase.mjs
 *
 * Salida: backups/supabase-<fecha>/<tabla>.json
 *
 * NOTA: requiere el service role key (acceso total). Consíguelo en
 * Supabase Dashboard → Project Settings → API → service_role.
 * Nunca lo subas al repo ni a variables públicas de Vercel.
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.REACT_APP_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Faltan variables. Uso:');
  console.error('  SUPABASE_URL=https://xxx.supabase.co SUPABASE_SERVICE_ROLE_KEY=eyJ... node scripts/backup-supabase.mjs');
  process.exit(1);
}

const TABLES = [
  'users',
  'profiles',
  'companies',
  'company_members',
  'company_invitations',
  'user_diagnostics',
  'user_progress',
  'user_settings',
  'module_feedback',
  'learning_events',
  'learning_content',
  'user_ai_content',
  'platform_admins',
  'analytics_events',
  'tool_clicks',
  'process_academy_plans',
  'company_profiles',
  'business_processes',
  'business_actions'
];

const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const outDir = join(process.cwd(), 'backups', `supabase-${stamp}`);
mkdirSync(outDir, { recursive: true });

const headers = {
  apikey: SERVICE_KEY,
  Authorization: `Bearer ${SERVICE_KEY}`
};

async function fetchTable(table) {
  const rows = [];
  let from = 0;
  const pageSize = 1000;
  for (;;) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${table}?select=*&order=created_at.asc.nullslast&limit=${pageSize}&offset=${from}`,
      { headers }
    );
    if (!res.ok) {
      // Algunas tablas no tienen created_at — reintentar sin order
      const res2 = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*&limit=${pageSize}&offset=${from}`, { headers });
      if (!res2.ok) throw new Error(`${table}: HTTP ${res2.status} ${await res2.text()}`);
      const data = await res2.json();
      rows.push(...data);
      if (data.length < pageSize) break;
      from += pageSize;
      continue;
    }
    const data = await res.json();
    rows.push(...data);
    if (data.length < pageSize) break;
    from += pageSize;
  }
  return rows;
}

let ok = 0;
let failed = 0;
for (const table of TABLES) {
  try {
    const rows = await fetchTable(table);
    writeFileSync(join(outDir, `${table}.json`), JSON.stringify(rows, null, 2), 'utf8');
    console.log(`✓ ${table}: ${rows.length} filas`);
    ok++;
  } catch (e) {
    console.warn(`✗ ${table}: ${e.message}`);
    failed++;
  }
}

console.log(`\nBackup completo en ${outDir}`);
console.log(`${ok} tablas exportadas, ${failed} fallaron.`);
if (failed > 0) process.exit(2);
