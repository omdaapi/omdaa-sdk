# Omdaa Mail — getting started

## 1. Create an account & mailbox

1. Sign up at [https://omdaa.com/dashboard](https://omdaa.com/dashboard).
2. Create an **Omdaa Mail** mailbox (`@omdaa.com` or `@omdaa.net`) from the Mail / Workspace section (product UI).
3. Create an **API key** with permissions that include mail and (if needed) `sessions:manage` for WhatsApp+MCP workflows.

Production base URL:

```text
https://omdaa.com/api/v1
```

Health check (no auth):

```bash
curl -sS https://omdaa.com/api/v1/health
```

## 2. Choose an integration path

| Goal | Start here |
|------|------------|
| Agent / IDE | [MCP setup](../developer/mcp-setup.md) · `https://omdaa.com/mcp` |
| Backend app | REST + [SDK packages](../../README.md#sdk-packages) |
| SMTP/IMAP clients | Credentials from dashboard or `get_mailbox_credentials` MCP tool |

## 3. First REST send (API key)

```bash
export OMDAA_API_KEY=omdaa_your_key
curl -sS -X POST 'https://omdaa.com/api/v1/mail/send' \
  -H "Authorization: Bearer $OMDAA_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "mailboxId": "YOUR_MAILBOX_ID",
    "to": ["recipient@example.com"],
    "subject": "Hello from Omdaa Mail",
    "text": "Plain-text body"
  }'
```

Exact fields depend on the live OpenAPI schema for `POST /mail/send` — use Swagger at `https://omdaa.com/api/v1/docs/swagger` or MCP `send_mail` inputSchema in [`../mcp/catalog.tools.json`](../mcp/catalog.tools.json).

## 4. First MCP send (API key)

```bash
curl -sS -X POST 'https://omdaa.com/api/v1/mcp' \
  -H "Authorization: Bearer $OMDAA_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "send_mail",
      "arguments": {
        "mailboxId": "YOUR_MAILBOX_ID",
        "to": ["recipient@example.com"],
        "subject": "Hello via MCP",
        "text": "Sent from tools/call"
      }
    }
  }'
```

## 5. SDK quick start

From repo root (Node example):

```bash
make install
export OMDAA_API_KEY=omdaa_your_key
node examples/mail/send-text.js
```

See [examples.md](examples.md) for all languages.

## Next steps

- [authentication.md](authentication.md)
- [sending.md](sending.md)
- [attachments.md](attachments.md)
- [quotas.md](quotas.md)