#!/usr/bin/env node
/**
 * Generate docs/MCP-TOOLS.md from committed docs/mcp/catalog.*.json
 */
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const info = JSON.parse(await readFile(join(root, 'docs/mcp/catalog.info.json'), 'utf8'));
const toolsFile = JSON.parse(await readFile(join(root, 'docs/mcp/catalog.tools.json'), 'utf8'));
const meta = info.data;
const tools = [...(toolsFile.result?.tools ?? [])].sort((a, b) => a.name.localeCompare(b.name));

const categories = [
  {
    title: 'Sessions & connection',
    match: (n) =>
      /^(list|create|get|delete|logout|pause|restart|regenerate|set|remove|update|clear|reset)_session|session|presence|proxy|connection|qr|diagnostic|cache/.test(
        n,
      ) && !n.startsWith('mail_'),
  },
  { title: 'Messaging & inbox', match: (n) => /message|chat|contact|inbox|read_receipt|typing|recording|label|archive|pin|block|search_messages|summarize|suggest/.test(n) && !n.startsWith('mail_') && !n.startsWith('send_mail') },
  { title: 'Media, buttons, status & polls', match: (n) => /media|button|sticker|voice|status|poll|reaction|location|forward_message|interactive/.test(n) },
  { title: 'Groups', match: (n) => /group/.test(n) },
  { title: 'Bulk & templates', match: (n) => /bulk|template|schedule/.test(n) && !n.startsWith('mail_') },
  { title: 'Webhooks', match: (n) => /webhook/.test(n) },
  { title: 'Omdaa Mail', match: (n) => /mail|mailbox/.test(n) },
  { title: 'Integrations (AI / n8n / Free API)', match: (n) => /integration|openai|n8n|free_api|free_outbox/.test(n) },
  { title: 'Geo links', match: (n) => /geo/.test(n) },
  { title: 'Support', match: (n) => /^support_/.test(n) },
  { title: 'Account, workspace & API keys', match: (n) => /profile|account|api_key|workspace|health|mcp_usage|stats/.test(n) },
];

function bucketTool(name) {
  for (const c of categories) {
    if (c.match(name)) return c.title;
  }
  return 'Other';
}

const byCat = new Map();
for (const t of tools) {
  const cat = bucketTool(t.name);
  if (!byCat.has(cat)) byCat.set(cat, []);
  byCat.get(cat).push(t);
}

function schemaSummary(schema) {
  if (!schema || typeof schema !== 'object') return '—';
  const req = schema.required ?? [];
  const props = schema.properties ?? {};
  const keys = Object.keys(props);
  if (keys.length === 0) return req.length ? `required: ${req.join(', ')}` : 'no parameters';
  const optional = keys.filter((k) => !req.includes(k));
  const parts = [];
  if (req.length) parts.push(`**required:** \`${req.join('`, `')}\``);
  if (optional.length) parts.push(`optional: \`${optional.slice(0, 8).join('`, `')}\`${optional.length > 8 ? '…' : ''}`);
  return parts.join(' · ') || '—';
}

const lines = [];
lines.push('# Omdaa MCP tool catalog', '');
lines.push(
  `**Version:** \`${meta.version}\` · **Tools:** **${tools.length}** · **Prompts:** **${(meta.prompts ?? []).length}** · **Resources:** **${(meta.resources ?? []).length}** · **Protocol:** \`${meta.protocolVersion ?? '2025-06-18'}\``,
);
lines.push(`**Endpoint:** \`https://omdaa.com/api/v1/mcp\` · **Discovery:** \`GET https://omdaa.com/api/v1/mcp/info\``, '');
lines.push(
  'This file is **generated** from committed snapshots in [`docs/mcp/`](mcp/). Regenerate with:',
  '',
  '```bash',
  'node scripts/fetch-mcp-catalog.mjs',
  'node scripts/generate-mcp-tools-doc.mjs',
  '```',
  '',
);
lines.push(
  'Auth: `Authorization: Bearer <API_KEY>` for `tools/call` (JWT required for `create_api_key`, `revoke_api_key`, `rotate_api_key`). Public discovery: `tools/list`, `prompts/*`, `resources/*`.',
  '',
  'Destructive tools require `confirm: true`.',
  '',
);

lines.push('## Summary by area', '', '| Area | Count |', '|------|------:|');
const order = [...categories.map((c) => c.title), 'Other'];
for (const cat of order) {
  const list = byCat.get(cat);
  if (list?.length) lines.push(`| ${cat} | ${list.length} |`);
}
lines.push(`| **Total** | **${tools.length}** |`, '');

lines.push('## Prompts', '');
for (const p of meta.prompts ?? []) {
  lines.push(`- \`${p}\``);
}
lines.push('', '## Resources', '');
for (const r of meta.resources ?? []) {
  lines.push(`- \`${r}\``);
}
lines.push('');

for (const cat of order) {
  const list = byCat.get(cat);
  if (!list?.length) continue;
  lines.push(`## ${cat} (${list.length})`, '', '| Tool | Description | Input |', '|------|-------------|-------|');
  for (const t of list) {
    const desc = (t.description ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
    lines.push(`| \`${t.name}\` | ${desc} | ${schemaSummary(t.inputSchema)} |`);
  }
  lines.push('');
}

lines.push('---', '', `_Generated at ${info.fetchedAt ?? toolsFile.fetchedAt ?? 'unknown'} from production read-only MCP._`, '');

await writeFile(join(root, 'docs/MCP-TOOLS.md'), lines.join('\n'));
console.log(`Wrote docs/MCP-TOOLS.md (${tools.length} tools)`);