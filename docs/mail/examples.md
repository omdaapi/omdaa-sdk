# Omdaa Mail — examples index

All scripts exit with code **1** when required environment variables are missing (CI-safe smoke pattern).

| Script | Description |
|--------|-------------|
| [`send-text.js`](../../examples/mail/send-text.js) | Plain-text send (Node SDK) |
| [`send-html.js`](../../examples/mail/send-html.js) | HTML + text |
| [`list-inbox.js`](../../examples/mail/list-inbox.js) | List messages |
| [`list-mailboxes.js`](../../examples/mail/list-mailboxes.js) | List mailboxes |
| [`send-text.py`](../../examples/mail/send-text.py) | Python send |
| [`send-text.php`](../../examples/mail/send-text.php) | PHP send |
| [`send-text.go`](../../examples/mail/send-text.go) | Go REST send |
| [`laravel-send.php`](../../examples/mail/laravel-send.php) | Laravel facade snippet |
| [`stage-and-send.js`](../../examples/mail/stage-and-send.js) | Attachment staging outline |
| [`check-quota.mcp.js`](../../examples/mail/check-quota.mcp.js) | MCP `mail_get_send_quota` |

### Required environment

```bash
export OMDAA_API_KEY=omdaa_...
export OMDAA_MAILBOX_ID=...   # when sending/reading a specific mailbox
```