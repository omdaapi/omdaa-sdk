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
  .listMessages({ mailboxId, folder: 'INBOX', limit: '10' })
  .then((r) => console.log(JSON.stringify(r.data ?? r, null, 2)))
  .catch((e) => {
    console.error(e.message || e);
    process.exit(1);
  });