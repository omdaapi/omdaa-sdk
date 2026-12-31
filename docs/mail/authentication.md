# Omdaa Mail — authentication

## Headers

All authenticated REST calls use:

```http
Authorization: Bearer <API_KEY or JWT>
Content-Type: application/json
```

Deprecated: `?key=` query authentication — do not use in new integrations.

## API key vs JWT

| Credential | Typical use |
|------------|----------------|
| **API key** (`omdaa_…`) | Server automation, MCP `tools/call`, most messaging + mail tools |
| **JWT** (dashboard session) | Creating/revoking API keys, some mailbox mutations, account profile |

MCP tools `create_api_key`, `revoke_api_key`, `rotate_api_key` require **JWT**, not API key alone.

## Mail-specific permissions

- MCP resource: `omdaa://docs/api-key-scopes` (listed in `GET /api/v1/mcp/info`).
- For WhatsApp session + mail automation, dashboard recommends **full access (`*`)** or scoped sets including mail + sessions.

## MCP discovery (no key required)

Public methods:

- `GET /api/v1/mcp/info`
- `tools/list`, `prompts/list`, `resources/list` via JSON-RPC on `POST /api/v1/mcp`

## Security practices

- Store keys in environment variables (`OMDAA_API_KEY`), never commit them.
- Rotate keys from the dashboard if leaked.
- Use app passwords (`create_mailbox_app_password`) for third-party mail clients instead of the primary mailbox password.

See also [../developer/security.md](../developer/security.md).