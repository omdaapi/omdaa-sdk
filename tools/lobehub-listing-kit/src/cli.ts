#!/usr/bin/env node
import { checkListing } from './check.js';

async function main() {
  const args = process.argv.slice(2);
  if (args[0] !== 'check') {
    console.error('Usage: omdaa-lobehub-kit check --dir <path> [--url <mcp-endpoint>]');
    process.exit(1);
  }
  let dir = process.cwd();
  let url: string | undefined;
  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--dir' && args[i + 1]) dir = args[++i];
    else if (args[i] === '--url' && args[i + 1]) url = args[++i];
  }

  const report = await checkListing(dir, url);
  console.log(`\nLobeHub Listing Kit — ${report.dir}\n`);
  for (const c of report.checks) {
    console.log(` ${c.pass ? '✓' : '✗'} ${c.detail}`);
  }
  if (report.mcp) {
    console.log(
      `\nMCP: ${report.mcp.counts.tools} tools · grade ${report.mcp.grade.toUpperCase()}\n`,
    );
  }
  process.exit(report.ok ? 0 : 1);
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});