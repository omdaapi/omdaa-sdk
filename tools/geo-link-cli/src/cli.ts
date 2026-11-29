#!/usr/bin/env node
import { mcpCall, parseMcpToolText } from '../../lib/mcp.ts';

function usage() {
  console.error(`Usage:
  OMDAA_API_KEY=... omdaa-geo list [--limit 20]
  OMDAA_API_KEY=... omdaa-geo create --title "Campaign" --url https://example.com
  OMDAA_API_KEY=... omdaa-geo delete --id LINK_ID --yes`);
  process.exit(1);
}

function requireKey(): string {
  const apiKey = process.env.OMDAA_API_KEY || '';
  if (!apiKey) {
    console.error('OMDAA_API_KEY required');
    process.exit(1);
  }
  return apiKey;
}

function getOpt(argv: string[], name: string): string | undefined {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : undefined;
}

async function main() {
  const argv = process.argv.slice(2);
  const cmd = argv[0];
  const apiKey = requireKey();
  const base = process.env.OMDAA_API_BASE || 'https://omdaa.com/api/v1';

  if (cmd === 'list') {
    const limit = parseInt(getOpt(argv, 'limit') || '20', 10);
    const r = await mcpCall(apiKey, 'list_geo_links', { limit, page: 1 }, base);
    console.log(parseMcpToolText(r) || JSON.stringify(r.body, null, 2));
    process.exit(r.ok ? 0 : 1);
  }

  if (cmd === 'create') {
    const title = getOpt(argv, 'title');
    const url = getOpt(argv, 'url');
    const description = getOpt(argv, 'description');
    if (!title || !url) usage();
    const r = await mcpCall(
      apiKey,
      'create_geo_link',
      { title, destinationUrl: url, description },
      base,
    );
    console.log(parseMcpToolText(r) || JSON.stringify(r.body, null, 2));
    process.exit(r.ok ? 0 : 1);
  }

  if (cmd === 'delete') {
    const id = getOpt(argv, 'id');
    if (!id || !argv.includes('--yes')) usage();
    const r = await mcpCall(apiKey, 'delete_geo_link', { linkId: id, confirm: true }, base);
    console.log(parseMcpToolText(r) || JSON.stringify(r.body, null, 2));
    process.exit(r.ok ? 0 : 1);
  }

  usage();
}

main().catch((e) => {
  console.error((e as Error).message);
  process.exit(2);
});