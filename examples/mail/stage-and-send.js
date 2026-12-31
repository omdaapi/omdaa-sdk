#!/usr/bin/env node
/**
 * Outline: stage attachment via MCP then send_mail.
 * Requires OMDAA_API_KEY, OMDAA_MAILBOX_ID, and optional STAGE_FILE_PATH.
 */
const fs = require('fs');

const apiKey = process.env.OMDAA_API_KEY;
const mailboxId = process.env.OMDAA_MAILBOX_ID;
if (!apiKey || !mailboxId) {
  console.error('Set OMDAA_API_KEY and OMDAA_MAILBOX_ID.');
  process.exit(1);
}

async function mcpCall(name, args) {
  const res = await fetch('https://omdaa.com/api/v1/mcp', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name, arguments: args },
    }),
  });
  return res.json();
}

(async () => {
  const filePath = process.env.STAGE_FILE_PATH;
  if (!filePath || !fs.existsSync(filePath)) {
    console.error('Set STAGE_FILE_PATH to an existing file for a live run.');
    process.exit(1);
  }
  const contentBase64 = fs.readFileSync(filePath).toString('base64');
  const staged = await mcpCall('mail_stage_attachment', {
    mailboxId,
    filename: require('path').basename(filePath),
    contentBase64,
  });
  console.log('staged:', JSON.stringify(staged, null, 2));
  // Parse attachment id from MCP result, then:
  // await mcpCall('send_mail', { mailboxId, to: [...], subject, attachments: [...] });
})();