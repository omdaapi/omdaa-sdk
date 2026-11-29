import { describe, expect, it } from 'vitest';
import { OMDAA_MAIL_DEFAULTS } from './mail-connect.ts';

describe('mail-dev-cli', () => {
  it('defaults to Contabo mail.omdaa.com', () => {
    expect(OMDAA_MAIL_DEFAULTS.imapHost).toBe('mail.omdaa.com');
    expect(OMDAA_MAIL_DEFAULTS.smtpHost).toBe('mail.omdaa.com');
  });
});