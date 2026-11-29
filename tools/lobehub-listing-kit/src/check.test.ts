import { describe, expect, it } from 'vitest';
import { checkListing } from './check.js';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '../../..');

describe('checkListing', () => {
  it('passes omdaa-sdk repo checks', async () => {
    const report = await checkListing(REPO_ROOT, 'https://omdaa.com/api/v1/mcp');
    expect(report.checks.find((c) => c.key === 'readme')?.pass).toBe(true);
    expect(report.checks.find((c) => c.key === 'lobehub_badge')?.pass).toBe(true);
    expect(report.checks.find((c) => c.key === 'license')?.pass).toBe(true);
    expect(report.checks.find((c) => c.key === 'manifest')?.pass).toBe(true);
    expect(report.mcp?.counts.tools).toBeGreaterThan(50);
  }, 45_000);
});