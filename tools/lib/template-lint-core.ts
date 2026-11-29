export type TemplateInput =
  | { type: 'text'; body: string }
  | {
      type: 'buttons';
      body: string;
      footer?: string;
      buttons: { id?: string; text: string }[];
    }
  | {
      type: 'list';
      body: string;
      buttonText: string;
      sections: { title: string; rows: { id: string; title: string; description?: string }[] }[];
    };

export type LintIssue = { level: 'error' | 'warn'; code: string; message: string };

const VAR_RE = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;

export function extractTemplateVars(text: string): string[] {
  const out = new Set<string>();
  for (const m of text.matchAll(VAR_RE)) {
    if (m[1]) out.add(m[1]);
  }
  return [...out];
}

export function lintTemplate(
  tpl: TemplateInput,
  knownVars: string[] = [],
): { ok: boolean; issues: LintIssue[] } {
  const issues: LintIssue[] = [];
  const known = new Set(knownVars);

  const checkVars = (text: string, field: string) => {
    for (const v of extractTemplateVars(text)) {
      if (knownVars.length && !known.has(v)) {
        issues.push({
          level: 'warn',
          code: 'unknown_var',
          message: `${field}: variable {{${v}}} not in --vars list`,
        });
      }
    }
    if (text.length > 4096) {
      issues.push({ level: 'error', code: 'body_long', message: `${field} exceeds 4096 chars` });
    }
  };

  if (tpl.type === 'text') {
    checkVars(tpl.body, 'body');
    if (!tpl.body.trim()) issues.push({ level: 'error', code: 'empty', message: 'body is empty' });
    if (tpl.body.length > 1024) {
      issues.push({ level: 'warn', code: 'wa_text', message: 'body > 1024 — may truncate on WhatsApp' });
    }
  }

  if (tpl.type === 'buttons') {
    checkVars(tpl.body, 'body');
    if (tpl.footer) checkVars(tpl.footer, 'footer');
    if (tpl.buttons.length === 0 || tpl.buttons.length > 3) {
      issues.push({
        level: 'error',
        code: 'button_count',
        message: 'buttons must be 1–3 items',
      });
    }
    for (const b of tpl.buttons) {
      if (b.text.length > 20) {
        issues.push({ level: 'error', code: 'button_text', message: `button "${b.text}" > 20 chars` });
      }
    }
  }

  if (tpl.type === 'list') {
    checkVars(tpl.body, 'body');
    if (tpl.buttonText.length > 20) {
      issues.push({ level: 'error', code: 'list_button', message: 'list buttonText > 20 chars' });
    }
    const rows = tpl.sections.flatMap((s) => s.rows);
    if (rows.length > 10) {
      issues.push({ level: 'error', code: 'list_rows', message: 'list rows max 10' });
    }
  }

  const ok = !issues.some((i) => i.level === 'error');
  return { ok, issues };
}