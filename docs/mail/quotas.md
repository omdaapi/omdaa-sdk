# Omdaa Mail — send quota & limits

## MCP

`mail_get_send_quota` — rolling outbound quota shared across mailboxes, REST sends, and MCP sends (see [omdaa.com/mcp](https://omdaa.com/mcp) product copy).

## REST

Inventory includes:

- `GET /mail/compose-limits`
- Quota-related fields on send responses (see OpenAPI)

Always check quota **before** bulk sends. Example: [`../../examples/mail/check-quota.mcp.js`](../../examples/mail/check-quota.mcp.js).