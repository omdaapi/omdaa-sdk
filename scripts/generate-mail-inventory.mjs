#!/usr/bin/env node
/**
 * Download OpenAPI inventory (read-only) and extract Omdaa Mail REST paths.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const URL = 'https://omdaa.net/api/openapi-inventory.json';

const res = await fetch(URL);
if (!res.ok) throw new Error(`openapi-inventory HTTP ${res.status}`);
const spec = await res.json();
const paths = spec.paths ?? {};

const mailPaths = {};
const re = /^\/(mail|mailboxes)(\/|$)/;
for (const [p, ops] of Object.entries(paths)) {
  if (re.test(p)) {
    mailPaths[p] = Object.fromEntries(
      Object.entries(ops).map(([method, def]) => [
        method,
        {
          summary: def.summary,
          operationId: def.operationId,
          tags: def.tags,
        },
      ]),
    );
  }
}

const outDir = join(root, 'docs', 'mail');
await mkdir(outDir, { recursive: true });
const payload = {
  fetchedAt: new Date().toISOString(),
  source: URL,
  baseUrl: 'https://omdaa.com/api/v1',
  pathCount: Object.keys(mailPaths).length,
  paths: mailPaths,
};
await writeFile(join(outDir, 'rest-inventory.json'), JSON.stringify(payload, null, 2) + '\n');
console.log(`Wrote docs/mail/rest-inventory.json (${payload.pathCount} paths)`);