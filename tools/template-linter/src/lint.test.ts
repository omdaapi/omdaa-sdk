import { describe, expect, it } from 'vitest';
import { lintTemplate } from '../../lib/template-lint-core.ts';

describe('template-linter', () => {
  it('flags too many buttons', () => {
    const { ok } = lintTemplate({
      type: 'buttons',
      body: 'Hi',
      buttons: [{ text: '1' }, { text: '2' }, { text: '3' }, { text: '4' }],
    });
    expect(ok).toBe(false);
  });

  it('warns on unknown var', () => {
    const { issues } = lintTemplate({ type: 'text', body: 'Hi {{missing}}' }, ['name']);
    expect(issues.some((i) => i.code === 'unknown_var')).toBe(true);
  });
});