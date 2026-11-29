#!/usr/bin/env node
import { auditMcpServer, type McpAuditReport } from '@oomdaa/mcp-audit-core';

function usage() {
  console.error(`Usage:
  omdaa-mcp-doctor audit <mcp-url> [--api-key KEY] [--json]

Example:
  omdaa-mcp-doctor audit https://omdaa.com/api/v1/mcp
  omdaa-mcp-doctor audit https://omdaa.com/api/v1/mcp --api-key omdaa_xxx`);
  process.exit(1);
}

function printReport(report: McpAuditReport) {
  console.log(`\nMCP Doctor — ${report.endpoint}\n`);
  console.log(`Grade: ${report.grade.toUpperCase()} (${report.scorePercent}%)`);
  if (report.serverVersion) console.log(`Server: ${report.serverVersion}`);
  console.log(
    `Counts: ${report.counts.tools} tools · ${report.counts.prompts} prompts · ${report.counts.resources} resources\n`,
  );
  for (const c of report.checks) {
    const icon = c.pass ? '✓' : '✗';
    const req = c.required ? ' [required]' : '';
    console.log(` ${icon} ${c.title}${req}${c.detail ? ` — ${c.detail}` : ''}`);
  }
  console.log(`\nLobeHub-ready: ${report.ok ? 'yes (required checks pass)' : 'no'}\n`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] !== 'audit' || !args[1]) usage();

  const url = args[1];
  let apiKey: string | undefined;
  let json = false;
  for (let i = 2; i < args.length; i++) {
    if (args[i] === '--api-key' && args[i + 1]) {
      apiKey = args[++i];
    } else if (args[i] === '--json') {
      json = true;
    }
  }

  try {
    const report = await auditMcpServer(url, {
      apiKey,
      sampleToolCall: 'get_health',
    });
    if (json) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      printReport(report);
    }
    process.exit(report.ok ? 0 : 1);
  } catch (err) {
    console.error(`Audit failed: ${(err as Error).message}`);
    process.exit(2);
  }
}

main();