import { describe, expect, it } from 'vitest';
import { PROBES } from './probes.ts';

describe('api-key-auditor probes', () => {
  it('has unique tools', () => {
    const names = PROBES.map((p) => p.tool);
    expect(new Set(names).size).toBe(names.length);
  });
});