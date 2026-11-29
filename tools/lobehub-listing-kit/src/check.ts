import { readFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import { auditMcpServer, type McpAuditReport } from '@oomdaa/mcp-audit-core';

export type ListingCheck = {
  key: string;
  pass: boolean;
  detail: string;
};

export type ListingReport = {
  dir: string;
  ok: boolean;
  checks: ListingCheck[];
  mcp?: McpAuditReport;
};

const BADGE_RE =
  /\[!\[MCP Badge\]\(https:\/\/lobehub\.com\/badge\/mcp\/[^)]+\)\]\(https:\/\/lobehub\.com\/mcp\/[^)]+\)/;

export async function checkListing(dir: string, mcpUrl?: string): Promise<ListingReport> {
  const checks: ListingCheck[] = [];

  const readmePath = join(dir, 'README.md');
  try {
    const readme = await readFile(readmePath, 'utf8');
    checks.push({
      key: 'readme',
      pass: readme.length > 100,
      detail: 'README.md present',
    });
    checks.push({
      key: 'lobehub_badge',
      pass: BADGE_RE.test(readme) || readme.includes('lobehub.com/badge/mcp/'),
      detail: 'LobeHub MCP badge in README',
    });
  } catch {
    checks.push({ key: 'readme', pass: false, detail: 'README.md missing' });
  }

  try {
    await access(join(dir, 'LICENSE'));
    checks.push({ key: 'license', pass: true, detail: 'LICENSE file present' });
  } catch {
    checks.push({ key: 'license', pass: false, detail: 'LICENSE missing' });
  }

  const manifestPath = join(dir, 'lhm.plugin.json');
  try {
    const raw = await readFile(manifestPath, 'utf8');
    const manifest = JSON.parse(raw) as Record<string, unknown>;
    const hasId = typeof manifest.identifier === 'string' && manifest.identifier.length > 0;
    const hasName = typeof manifest.name === 'string';
    const hasVersion = typeof manifest.version === 'string';
    const tools = Array.isArray(manifest.tools) ? manifest.tools.length : 0;
    checks.push({
      key: 'manifest',
      pass: hasId && hasName && hasVersion,
      detail: `lhm.plugin.json — id/name/version ${tools ? `· ${tools} tools declared` : ''}`,
    });
    if (typeof manifest.cloudEndpoint === 'string') {
      checks.push({
        key: 'cloud_endpoint',
        pass: manifest.cloudEndpoint.startsWith('https://'),
        detail: `cloudEndpoint: ${manifest.cloudEndpoint}`,
      });
    }
  } catch {
    checks.push({
      key: 'manifest',
      pass: false,
      detail: 'lhm.plugin.json missing — run: npx @lobehub/market-cli plugin init --url <mcp>',
    });
  }

  let mcp: McpAuditReport | undefined;
  const url = mcpUrl || process.env.OMDAA_MCP_URL;
  if (url) {
    mcp = await auditMcpServer(url);
    checks.push({
      key: 'mcp_tools',
      pass: mcp.counts.tools > 0,
      detail: `Live MCP: ${mcp.counts.tools} tools`,
    });
    checks.push({
      key: 'mcp_grade',
      pass: mcp.grade === 'a' || mcp.grade === 'b',
      detail: `MCP grade ${mcp.grade.toUpperCase()} (${mcp.scorePercent}%)`,
    });
  }

  const hardFail = checks.some((c) =>
    ['readme', 'license', 'lobehub_badge', 'manifest', 'mcp_tools'].includes(c.key) && !c.pass,
  );
  return {
    dir,
    ok: !hardFail && (!mcp || mcp.ok),
    checks,
    mcp,
  };
}