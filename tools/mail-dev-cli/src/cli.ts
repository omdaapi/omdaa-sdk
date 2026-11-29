#!/usr/bin/env node
import {
  OMDAA_MAIL_DEFAULTS,
  testImapLogin,
  testSmtpConnect,
  testTlsReachable,
} from './mail-connect.ts';

function usage() {
  console.error(`Usage:
  omdaa-mail-dev discover
  omdaa-mail-dev test-imap
  omdaa-mail-dev test-smtp
  omdaa-mail-dev test-reachability

Env (test-imap):
  OMDAA_MAIL_USER   full @omdaa.com address
  OMDAA_MAIL_PASS   mailbox password
  MAIL_IMAP_HOST    (default mail.omdaa.com)
  MAIL_IMAP_PORT    (default 993)`);
  process.exit(1);
}

async function main() {
  const cmd = process.argv[2];
  const imapHost = process.env.MAIL_IMAP_HOST || OMDAA_MAIL_DEFAULTS.imapHost;
  const imapPort = parseInt(process.env.MAIL_IMAP_PORT || String(OMDAA_MAIL_DEFAULTS.imapPort), 10);
  const smtpHost = process.env.MAIL_SMTP_HOST || OMDAA_MAIL_DEFAULTS.smtpHost;
  const smtpPort = parseInt(process.env.MAIL_SMTP_PORT || String(OMDAA_MAIL_DEFAULTS.smtpPort), 10);

  if (cmd === 'discover') {
    console.log(
      JSON.stringify(
        {
          platform: 'Omdaa Mail (Contabo)',
          imap: { host: imapHost, port: imapPort, tls: true },
          smtp: { host: smtpHost, port: smtpPort, starttls: true },
          webmail: 'https://mail.omdaa.com',
        },
        null,
        2,
      ),
    );
    return;
  }

  if (cmd === 'test-reachability') {
    const imap = await testTlsReachable(imapHost, imapPort);
    // Port 587 is STARTTLS (plain EHLO first); 465 is implicit TLS
    const smtp =
      smtpPort === 587
        ? await testSmtpConnect(smtpHost, smtpPort)
        : smtpPort === 465
          ? await testTlsReachable(smtpHost, smtpPort)
          : await testSmtpConnect(smtpHost, smtpPort);
    console.log(JSON.stringify({ imap, smtp, note: '587=STARTTLS (EHLO), 993=IMAPS' }, null, 2));
    process.exit(imap.ok && smtp.ok ? 0 : 1);
  }

  if (cmd === 'test-smtp') {
    const r = await testSmtpConnect(smtpHost, smtpPort);
    console.log(JSON.stringify({ host: smtpHost, port: smtpPort, ...r }, null, 2));
    process.exit(r.ok ? 0 : 1);
  }

  if (cmd === 'test-imap') {
    const user = process.env.OMDAA_MAIL_USER;
    const pass = process.env.OMDAA_MAIL_PASS;
    if (!user || !pass) {
      console.error('Set OMDAA_MAIL_USER and OMDAA_MAIL_PASS');
      process.exit(1);
    }
    const r = await testImapLogin(imapHost, imapPort, user, pass);
    console.log(JSON.stringify({ host: imapHost, port: imapPort, user, ...r }, null, 2));
    process.exit(r.ok ? 0 : 1);
  }

  usage();
}

main().catch((e) => {
  console.error((e as Error).message);
  process.exit(2);
});