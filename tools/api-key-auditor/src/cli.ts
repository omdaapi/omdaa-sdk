#!/usr/bin/env node
import { mcpCall, parseMcpToolText } from '../../lib/mcp.ts';
import { PROBES } from './probes.ts';

const PERMISSION_CATALOG = [
  '*',
  'messages:send',
  'messages:receive',
  'sessions:manage',
  'sessions:read',
  'groups:manage',
  'groups:read',
  'contacts:read',
  'webhooks:manage',
  'integrations:manage',
  'storage:manage',
  'labels:manage',
  'chats:manage',
  'dashboard:read',
  'agents:manage',
  'agents:run',
];

async function main() {
  const json = process.argv.includes('--json');
  const apiKey = process.env.OMDAA_API_KEY || process.argv.find((a) => a.startsWith('omdaa_'));
  if (!apiKey) {
    console.error('Usage: OMDAA_API_KEY=omdaa_xxx omdaa-key-audit [--json]');
    process.exit(1);
  }
  const base = process.env.OMDAA_API_BASE || 'https://omdaa.com/api/v1';

  const rows: {
    label: string;
    permission: string;
    allowed: boolean;
    detail: string;
  }[] = [];

  for (const p of PROBES) {
    const r = await mcpCall(apiKey, p.tool, p.args, base);
    const allowed = r.ok || (!r.forbidden && r.status < 500);
    const detail = r.forbidden
      ? 'permission denied'
      : r.ok
        ? 'ok'
        : (parseMcpToolText(r) || r.errorMessage || `HTTP ${r.status}`).slice(0, 60);
    rows.push({ label: p.label, permission: p.permission, allowed, detail });
  }

  if (json) {
    console.log(JSON.stringify({ catalog: PERMISSION_CATALOG, probes: rows }, null, 2));
  } else {
    console.log('\nAPI key scope audit (MCP probes)\n');
    console.log('Catalog:', PERMISSION_CATALOG.join(', '));
    console.log('');
    for (const row of rows) {
      console.log(`${row.allowed ? '✅' : '❌'} ${row.label.padEnd(18)} [${row.permission}] — ${row.detail}`);
    }
    console.log('');
  }
  process.exit(rows.every((r) => r.allowed || r.detail !== 'permission denied') ? 0 : 1);
}

main().catch((e) => {
  console.error((e as Error).message);
  process.exit(2);
});