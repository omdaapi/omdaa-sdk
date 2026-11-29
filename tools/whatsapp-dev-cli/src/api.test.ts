import { describe, expect, it } from 'vitest';
import { getHealth, getMcpInfo } from './api.js';

describe('whatsapp-dev-cli api', () => {
  it('fetches public health', async () => {
    const h = await getHealth();
    expect(h).toBeTruthy();
  }, 15_000);

  it('fetches mcp info with tool count', async () => {
    const info = (await getMcpInfo()) as { tools?: string[]; version?: string };
    expect(Array.isArray(info.tools)).toBe(true);
    expect((info.tools || []).length).toBeGreaterThan(50);
    expect(info.version).toMatch(/2\./);
  }, 15_000);
});