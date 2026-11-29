import { describe, expect, it } from 'vitest';
import { estimateBulkDuration, parsePhoneCsv } from '../../lib/csv-phones.ts';

describe('bulk dry-run', () => {
  it('parses phones from csv', () => {
    const csv = 'phone,name\n966512345678,Ali\n0500000000,Bob';
    const phones = parsePhoneCsv(csv);
    expect(phones).toContain('966512345678');
    expect(phones).toContain('0500000000');
  });

  it('estimates duration', () => {
    const e = estimateBulkDuration(100, 2000);
    expect(e.totalSeconds).toBe(200);
  });
});