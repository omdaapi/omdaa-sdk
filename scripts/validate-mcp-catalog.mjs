#!/usr/bin/env node
/**
 * Validate committed MCP snapshots vs live production (read-only).
 * Set SKIP_MCP_LIVE=1 to validate internal consistency only (no network).
 */
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const info = JSON.parse(await readFile(join(root, 'docs/mcp/catalog.info.json'), 'utf8'));
const toolsFile = JSON.parse(await readFile(join(root, 'docs/mcp/catalog.tools.json'), 'utf8'));
const localTools = new Set((toolsFile.result?.tools ?? []).map((t) => t.name));
const localMeta = info.data;

let failed = false;
function fail(msg) {
  console.error('FAIL:', msg);
  failed = true;
}

const infoNames = new Set(localMeta.tools ?? []);
if (infoNames.size && infoNames.size !== localTools.size) {
  fail(`catalog.info tool name count ${infoNames.size} != catalog.tools ${localTools.size}`);
}
for (const n of infoNames) {
  if (!localTools.has(n)) fail(`tool ${n} in info but not in tools snapshot`);
}

if (process.env.SKIP_MCP_LIVE === '1') {
  console.log('SKIP_MCP_LIVE=1 — internal snapshot checks only');
  process.exit(failed ? 1 : 0);
}

const INFO_URL = 'https://omdaa.com/api/v1/mcp/info';
const MCP_URL = 'https://omdaa.com/api/v1/mcp';
const resInfo = await fetch(INFO_URL);
const liveInfo = (await resInfo.json()).data;
const resTools = await fetch(MCP_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }),
});
const liveTools = new Set(((await resTools.json()).result?.tools ?? []).map((t) => t.name));

if (liveInfo.version !== localMeta.version) {
  fail(`version live ${liveInfo.version} != committed ${localMeta.version}`);
}
if (liveTools.size !== localTools.size) {
  fail(`tool count live ${liveTools.size} != committed ${localTools.size}`);
}
for (const n of liveTools) {
  if (!localTools.has(n)) fail(`missing locally: ${n}`);
}
for (const n of localTools) {
  if (!liveTools.has(n)) fail(`extra locally: ${n}`);
}

if (failed) process.exit(1);
console.log(`OK: MCP ${localMeta.version} — ${localTools.size} tools match production`);