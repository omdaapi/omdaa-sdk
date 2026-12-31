#!/usr/bin/env node
/**
 * Send plain-text mail via SDK (Node).
 *   export OMDAA_API_KEY=...
 *   export OMDAA_MAILBOX_ID=...
 *   node examples/mail/send-text.js
 */
const path = require('path');
let OmdaaClient, OmdaaError;
try {
  ({ OmdaaClient, OmdaaError } = require('@omdaafreeapi/omdaa-api-client'));
} catch {
  ({ OmdaaClient, OmdaaError } = require(path.resolve(__dirname, '../../packages/omdaa-js/dist/index.js')));
}

const apiKey = process.env.OMDAA_API_KEY;
const mailboxId = process.env.OMDAA_MAILBOX_ID;
const to = process.env.OMDAA_MAIL_TO || 'recipient@example.com';

if (!apiKey || !mailboxId) {
  console.error('Set OMDAA_API_KEY and OMDAA_MAILBOX_ID.');
  process.exit(1);
}

const client = new OmdaaClient({ apiKey });

(async () => {
  try {
    const res = await client.mail.send({
      mailboxId,
      to: [to],
      subject: 'Omdaa Mail test',
      text: 'Hello from examples/mail/send-text.js',
    });
    console.log('Sent:', res.data ?? res);
  } catch (err) {
    if (err instanceof OmdaaError) console.error('API error:', err.status, err.message);
    else console.error(err);
    process.exit(1);
  }
})();