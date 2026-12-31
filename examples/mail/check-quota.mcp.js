#!/usr/bin/env node
const apiKey = process.env.OMDAA_API_KEY;
if (!apiKey) {
  console.error('Set OMDAA_API_KEY.');
  process.exit(1);
}

fetch('https://omdaa.com/api/v1/mcp', {
  method: 'POST',
  headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'tools/call',
    params: { name: 'mail_get_send_quota', arguments: {} },
  }),
})
  .then((r) => r.json())
  .then((j) => console.log(JSON.stringify(j, null, 2)))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });