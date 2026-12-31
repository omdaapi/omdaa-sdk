#!/usr/bin/env node
const path = require('path');
let OmdaaClient;
try {
  ({ OmdaaClient } = require('@omdaafreeapi/omdaa-api-client'));
} catch {
  ({ OmdaaClient } = require(path.resolve(__dirname, '../../packages/omdaa-js/dist/index.js')));
}

const apiKey = process.env.OMDAA_API_KEY;
if (!apiKey) {
  console.error('Set OMDAA_API_KEY.');
  process.exit(1);
}

const client = new OmdaaClient({ apiKey });
client.mailboxes
  .list()
  .then((r) => console.log(JSON.stringify(r.data ?? r, null, 2)))
  .catch((e) => {
    console.error(e.message || e);
    process.exit(1);
  });