# Omdaa Mail — sending

## REST — `POST /api/v1/mail/send`

Primary route for outbound mail from a mailbox. Committed inventory entry: see [`rest-inventory.json`](rest-inventory.json) → `/mail/send`.

Typical body fields (confirm against live Swagger / OpenAPI):

| Field | Role |
|-------|------|
| `mailboxId` | Source mailbox |
| `to` | Array of recipients |
| `cc`, `bcc` | Optional copies |
| `subject` | Subject line |
| `text` | Plain text body |
| `html` | Optional HTML body |
| `attachments` | References to staged attachment IDs when using staging flow |

Related routes:

- `POST /mail/draft` — save draft
- Scheduled send/cancel — `/mail/scheduled/*` and MCP `mail_list_scheduled`, `mail_cancel_scheduled`

## MCP tools

| Tool | Purpose |
|------|---------|
| `send_mail` | Send message |
| `mail_send_message` | Alternate send entry point (see inputSchema) |
| `mail_reply_message` | Reply to UID |
| `mail_forward_message` | Forward UID |
| `mail_get_send_quota` | Rolling send quota for account |

Schemas: [`../mcp/catalog.tools.json`](../mcp/catalog.tools.json).

## SDK examples

**Node** (`client.mail.send`):

```javascript
await client.mail.send({
  mailboxId: process.env.OMDAA_MAILBOX_ID,
  to: ['user@example.com'],
  subject: 'Subject',
  text: 'Body',
  html: '<p>Body</p>',
});
```

**Python:** `client.mail.send({...})`  
**PHP:** `$client->mail()->send([...])`

Runnable scripts: [`../../examples/mail/`](../../examples/mail/).

## Multiple recipients & CC/BCC

Pass arrays on REST `to` / `cc` / `bcc` or the equivalent MCP arguments — match the tool schema for your MCP version (2.5.0).

## Errors

See [errors.md](errors.md). Common cases: quota exceeded (`mail_get_send_quota`), invalid mailbox, validation on attachment IDs.