import { describe, expect, it } from 'vitest';
import { auditMcpServer } from '@oomdaa/mcp-audit-core';

describe('mcp-doctor audit', () => {
  it('returns structured report', async () => {
    const report = await auditMcpServer('https://omdaa.com/api/v1/mcp');
    expect(report).toMatchObject({
      endpoint: expect.stringContaining('omdaa.com'),
      checks: expect.any(Array),
      counts: expect.objectContaining({ tools: expect.any(Number) }),
    });
  }, 30_000);
});