import { describe, expect, it } from 'vitest';
import { auditMcpServer } from './index.js';

describe('auditMcpServer (integration)', () => {
  it(
    'audits production Omdaa MCP without API key',
    async () => {
      const report = await auditMcpServer('https://omdaa.com/api/v1/mcp');
      expect(report.checks.find((c) => c.key === 'initialize')?.pass).toBe(true);
      expect(report.counts.tools).toBeGreaterThan(50);
      expect(report.counts.prompts).toBeGreaterThanOrEqual(4);
      expect(report.counts.resources).toBeGreaterThanOrEqual(4);
      expect(report.checks.find((c) => c.key === 'public_discovery')?.pass).toBe(true);
      expect(report.checks.find((c) => c.key === 'protected_call')?.pass).toBe(true);
    },
    30_000,
  );
});