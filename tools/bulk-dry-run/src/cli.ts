#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { mcpCall, parseMcpToolText } from '../../lib/mcp.ts';
import { estimateBulkDuration, parsePhoneCsv } from '../../lib/csv-phones.ts';

function usage() {
  console.error(`Usage:
  omdaa-bulk-dry-run --csv recipients.csv --message "Hello {{name}}"
    [--delay-ms 2000] [--sample-check 5] [--vars name=Ali]

Options:
  --csv          Path to CSV (first column = phone)
  --message      Campaign text (supports {{var}})
  --delay-ms     Delay between sends in real bulk (default 2000)
  --sample-check N  Check first N numbers on WhatsApp via API (requires OMDAA_API_KEY)
  --session      Session id for checks (default: default)
  --json         JSON report`);
  process.exit(1);
}

function parseArgs(argv: string[]) {
  const out: Record<string, string> = {};
  let json = false;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') json = true;
    else if (a.startsWith('--') && argv[i + 1] && !argv[i + 1].startsWith('--')) {
      out[a.slice(2)] = argv[++i];
    }
  }
  return { opts: out, json };
}

function renderMessage(template: string, vars: Record<string, string>): string {
  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, k) => vars[k] ?? `{{${k}}}`);
}

async function main() {
  const { opts, json } = parseArgs(process.argv.slice(2));
  if (!opts.csv || !opts.message) usage();

  const csv = readFileSync(opts.csv, 'utf8');
  const phones = parsePhoneCsv(csv);
  const delayMs = parseInt(opts['delay-ms'] || '2000', 10);
  const estimate = estimateBulkDuration(phones.length, delayMs);
  const vars: Record<string, string> = {};
  for (const part of (opts.vars || '').split(',').filter(Boolean)) {
    const [k, v] = part.split('=');
    if (k && v) vars[k.trim()] = v.trim();
  }
  const preview = renderMessage(opts.message, vars);

  const apiKey = process.env.OMDAA_API_KEY;
  const sampleN = Math.min(phones.length, parseInt(opts['sample-check'] || '0', 10));
  const checks: { phone: string; onWhatsApp?: boolean; note?: string }[] = [];

  if (sampleN > 0 && apiKey) {
    const sessionId = opts.session || 'default';
    for (const phone of phones.slice(0, sampleN)) {
      const r = await mcpCall(apiKey, 'check_whatsapp_number', { phone, sessionId });
      const text = parseMcpToolText(r);
      checks.push({
        phone,
        onWhatsApp: r.ok && !text.toLowerCase().includes('not on whatsapp'),
        note: r.forbidden ? 'permission denied' : r.ok ? 'ok' : r.errorMessage || text.slice(0, 80),
      });
    }
  } else if (sampleN > 0 && !apiKey) {
    checks.push({ phone: '-', note: 'Set OMDAA_API_KEY for sample-check' });
  }

  const report = {
    dryRun: true,
    recipients: phones.length,
    invalidRowsSkipped: 0,
    delayMs,
    durationEstimate: estimate,
  // Cost: platform-specific; informational only
    note: 'No messages sent. Use create_bulk_campaign on API to start a real job.',
    messagePreview: preview,
    sampleChecks: checks,
  };

  if (json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log('\nBulk campaign dry-run\n');
    console.log(`Recipients (unique): ${phones.length}`);
    console.log(`Timing: ${estimate.human}`);
    console.log('\nMessage preview:\n---');
    console.log(preview);
    console.log('---\n');
    if (checks.length) {
      console.log('Sample WhatsApp checks:');
      for (const c of checks) {
        console.log(`  ${c.phone}: ${c.onWhatsApp ? 'likely on WA' : c.note || 'unknown'}`);
      }
    }
  }
}

main().catch((e) => {
  console.error((e as Error).message);
  process.exit(2);
});