#!/usr/bin/env node
/**
 * Read-only fetch of production MCP catalog (info + tools/list).
 * Writes docs/mcp/catalog.info.json and docs/mcp/catalog.tools.json
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'docs', 'mcp');
const INFO_URL = 'https://omdaa.com/api/v1/mcp/info';
const MCP_URL = 'https://omdaa.com/api/v1/mcp';

async function fetchJson(url, init) {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.json();
}

const infoWrap = await fetchJson(INFO_URL);
const toolsList = await fetchJson(MCP_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }),
});

const data = infoWrap.data ?? infoWrap;
const tools = toolsList.result?.tools ?? [];
if (!data?.version) throw new Error('Unexpected mcp/info shape');
if (tools.length === 0) throw new Error('tools/list returned no tools');

await mkdir(outDir, { recursive: true });
const fetchedAt = new Date().toISOString();
await writeFile(
  join(outDir, 'catalog.info.json'),
  JSON.stringify({ fetchedAt, data }, null, 2) + '\n',
);
await writeFile(
  join(outDir, 'catalog.tools.json'),
  JSON.stringify({ fetchedAt, result: { tools } }, null, 2) + '\n',
);

console.log(
  `MCP ${data.version}: ${tools.length} tools, ${(data.prompts ?? []).length} prompts, ${(data.resources ?? []).length} resources`,
);