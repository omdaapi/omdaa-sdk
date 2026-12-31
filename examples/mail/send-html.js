#!/usr/bin/env node
const path = require('path');
let OmdaaClient;
try {
  ({ OmdaaClient } = require('@omdaafreeapi/omdaa-api-client'));
} catch {
  ({ OmdaaClient } = require(path.resolve(__dirname, '../../packages/omdaa-js/dist/index.js')));
}

const apiKey = process.env.OMDAA_API_KEY;
const mailboxId = process.env.OMDAA_MAILBOX_ID;
if (!apiKey || !mailboxId) {
  console.error('Set OMDAA_API_KEY and OMDAA_MAILBOX_ID.');
  process.exit(1);
}

const client = new OmdaaClient({ apiKey });
client.mail
  .send({
    mailboxId,
    to: [process.env.OMDAA_MAIL_TO || 'recipient@example.com'],
    subject: 'HTML test',
    text: 'Plain fallback',
    html: '<p><strong>HTML</strong> from Omdaa Mail</p>',
  })
  .then((r) => console.log(r.data ?? r))
  .catch((e) => {
    console.error(e.message || e);
    process.exit(1);
  });