import { describe, expect, it, beforeAll, afterAll } from 'vitest';
import { createMcpServer, API_KEY } from './server.js';
import type { Server } from 'node:http';
import { auditMcpServer } from '@oomdaa/mcp-audit-core';

let server: Server;
let base: string;

beforeAll(async () => {
  server = createMcpServer();
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      if (addr && typeof addr === 'object') {
        base = `http://127.0.0.1:${addr.port}/mcp`;
      }
      resolve();
    });
  });
}, 10_000);

afterAll(() => new Promise<void>((r) => server.close(() => r())));

describe('http-mcp-starter', () => {
  it('passes mcp-doctor audit with API key', async () => {
    const report = await auditMcpServer(base, { apiKey: API_KEY, sampleToolCall: 'get_health' });
    expect(report.checks.find((c) => c.key === 'initialize')?.pass).toBe(true);
    expect(report.counts.tools).toBe(2);
    expect(report.counts.prompts).toBe(1);
    expect(report.counts.resources).toBe(1);
    expect(report.checks.find((c) => c.key === 'protected_call')?.pass).toBe(true);
    expect(report.checks.find((c) => c.key === 'validated_call')?.pass).toBe(true);
    expect(report.ok).toBe(true);
  }, 15_000);
});