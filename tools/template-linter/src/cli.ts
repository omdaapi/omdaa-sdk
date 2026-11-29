#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { lintTemplate, type TemplateInput } from '../../lib/template-lint-core.ts';

function usage() {
  console.error(`Usage:
  omdaa-template-lint template.json [--vars name,order_id]
  omdaa-template-lint --stdin [--vars ...]

JSON shape: { "type": "text"|"buttons"|"list", ... }`);
  process.exit(1);
}

async function main() {
  const argv = process.argv.slice(2);
  const varsIdx = argv.indexOf('--vars');
  const knownVars =
    varsIdx >= 0 ? (argv[varsIdx + 1] || '').split(',').map((s) => s.trim()).filter(Boolean) : [];
  const file = argv.find((a) => !a.startsWith('--') && a !== (varsIdx >= 0 ? argv[varsIdx + 1] : ''));
  const stdin = argv.includes('--stdin');

  let raw: string;
  if (stdin) {
    raw = await new Promise<string>((res, rej) => {
      let b = '';
      process.stdin.setEncoding('utf8');
      process.stdin.on('data', (c) => (b += c));
      process.stdin.on('end', () => res(b));
      process.stdin.on('error', rej);
    });
  } else if (file) {
    raw = readFileSync(file, 'utf8');
  } else usage();

  const tpl = JSON.parse(raw) as TemplateInput;
  const { ok, issues } = lintTemplate(tpl, knownVars);

  for (const i of issues) {
    const icon = i.level === 'error' ? '✗' : '⚠';
    console.log(`${icon} [${i.code}] ${i.message}`);
  }
  console.log(ok ? '\nTemplate OK' : '\nTemplate has errors');
  process.exit(ok ? 0 : 1);
}

main().catch((e) => {
  console.error((e as Error).message);
  process.exit(2);
});