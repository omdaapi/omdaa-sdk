#!/usr/bin/env node
/** Sync lhm.plugin.json tools + version from docs/mcp snapshots */
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const info = JSON.parse(await readFile(join(root, 'docs/mcp/catalog.info.json'), 'utf8')).data;
const tools = JSON.parse(await readFile(join(root, 'docs/mcp/catalog.tools.json'), 'utf8')).result.tools;
const lhmPath = join(root, 'lhm.plugin.json');
const lhm = JSON.parse(await readFile(lhmPath, 'utf8'));

lhm.version = info.version;
lhm.description = `Official Omdaa WhatsApp + Mail MCP (${tools.length} tools). Free forever. Protocol ${info.protocolVersion ?? '2025-06-18'}. Auth: Authorization Bearer OMDAA_API_KEY.`;
lhm.tools = tools.map((t) => ({
  name: t.name,
  description: t.description,
  inputSchema: t.inputSchema ?? { type: 'object', properties: {} },
}));
if (info.prompts) {
  lhm.prompts = info.prompts.map((name) => {
    const existing = (lhm.prompts ?? []).find((p) => p.name === name);
    return existing ?? { name, title: name, description: name, arguments: [] };
  });
}

await writeFile(lhmPath, JSON.stringify(lhm, null, 2) + '\n');
console.log(`Updated lhm.plugin.json → v${lhm.version}, ${lhm.tools.length} tools`);