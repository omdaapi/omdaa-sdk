#!/usr/bin/env node
/** Generate docs/mail/REST_COVERAGE.md from rest-inventory.json + SDK path map */
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const inv = JSON.parse(await readFile(join(root, 'docs/mail/rest-inventory.json'), 'utf8'));

const sdkExact = new Set([
  '/mail/send',
  '/mail/draft',
  '/mail/folders',
  '/mail/messages',
  '/mail/push-watch',
  '/mailboxes',
  '/mailboxes/check-availability',
]);
function sdkSupport(path) {
  if (sdkExact.has(path)) return 'yes';
  if (path.startsWith('/mail/messages/') && path.includes('/attachment/')) return 'yes (getAttachment)';
  if (path.startsWith('/mail/messages/{uid}')) {
    if (path.endsWith('/seen') || path.endsWith('/starred') || path.endsWith('/move')) return 'yes';
    if (path.match(/\/messages\/\{uid\}$/)) return 'yes';
    return 'partial';
  }
  if (path.startsWith('/mailboxes')) return 'yes (mailboxes resource)';
  return 'no — use REST or MCP';
}

const docHints = await readFile(join(root, 'docs/mail/README.md'), 'utf8');
function documented(path, method) {
  if (docHints.includes(path)) return 'yes';
  const seg = path.split('/').filter(Boolean)[0];
  if (seg === 'mail' && /sending|receiving|attachments|aliases|quotas|mailboxes/i.test(docHints)) return 'partial';
  return 'partial';
}

const exampleFor = (path, method) => {
  if (path === '/mail/send' && method === 'post') return 'examples/mail/send-text.js';
  if (path === '/mail/messages' && method === 'get') return 'examples/mail/list-inbox.js';
  if (path === '/mailboxes' && method === 'get') return 'examples/mail/list-mailboxes.js';
  if (path.includes('attachments/stage')) return 'examples/mail/stage-and-send.js';
  if (path.includes('compose-limits')) return 'examples/mail/check-quota.mcp.js (MCP quota)';
  return '—';
};

const lines = [
  '# Omdaa Mail — REST route coverage matrix',
  '',
  `Generated from [\`rest-inventory.json\`](rest-inventory.json) (**${inv.pathCount}** paths, ${Object.values(inv.paths).reduce((n, o) => n + Object.keys(o).length, 0)} HTTP operations).`,
  '',
  '| Method | Endpoint | Purpose (OpenAPI) | Documented | Example | SDK 1.2.0 | Integration | Gap |',
  '|--------|----------|-------------------|------------|---------|-----------|---------------|-----|',
];

for (const path of Object.keys(inv.paths).sort()) {
  for (const [method, meta] of Object.entries(inv.paths[path]).sort()) {
    const sdk = sdkSupport(path);
    const doc = documented(path, method);
    const ex = exampleFor(path, method);
    const integration = sdk.startsWith('yes') ? 'SDK' : 'REST or MCP';
    const gap = doc === 'partial' && integration !== 'SDK' ? 'doc/SDK' : doc === 'partial' ? 'doc' : integration.includes('MCP') ? 'SDK' : '—';
    lines.push(
      `| ${method.toUpperCase()} | \`${path}\` | ${(meta.summary || meta.operationId || '').replace(/\|/g, '/')} | ${doc} | ${ex} | ${sdk} | ${integration} | ${gap} |`,
    );
  }
}

lines.push('', '_Regenerate: `node scripts/generate-mail-rest-coverage.mjs`_', '');
await writeFile(join(root, 'docs/mail/REST_COVERAGE.md'), lines.join('\n'));
console.log('Wrote docs/mail/REST_COVERAGE.md');