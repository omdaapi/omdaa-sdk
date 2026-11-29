# Mail Dev CLI (`@oomdaa/mail-dev-cli`)

Omdaa Mail runs on **Contabo** (`mail.omdaa.com`) — not Hostinger.

npm: https://www.npmjs.com/package/@oomdaa/mail-dev-cli

Use **1.0.2+** for correct SMTP check on port 587 (STARTTLS, not direct TLS).

```bash
npx @oomdaa/mail-dev-cli discover
npx @oomdaa/mail-dev-cli test-reachability
npx @oomdaa/mail-dev-cli test-smtp
OMDAA_MAIL_USER=you@omdaa.com OMDAA_MAIL_PASS=*** npx @oomdaa/mail-dev-cli test-imap
```