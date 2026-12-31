# Omdaa WhatsApp MCP — Cursor Plugin

Free forever WhatsApp + Mail MCP server for [Cursor](https://cursor.com). Link sessions, send messages, manage inbox/groups/campaigns, Omdaa Mail, webhooks, and account integrations — from the agent.

**Wassenger MCP alternative** — no Enterprise plan · **MCP v2.5.0** · **138 tools** · 4 prompts · 6 resources · WhatsApp + Omdaa Mail · **Bearer auth**

| Resource | Link |
|----------|------|
| **Cursor Directory** | [cursor.directory/plugins/omdaa-api](https://cursor.directory/plugins/omdaa-api) |
| Landing | [omdaa.com/mcp](https://omdaa.com/mcp) |
| Full tool catalog | [docs/MCP-TOOLS.md](../../docs/MCP-TOOLS.md) |
| Docs (EN) | [omdaa.net/guides/mcp-en.html](https://omdaa.net/guides/mcp-en.html) |
| Docs (AR) | [omdaa.net/guides/mcp-ar.html](https://omdaa.net/guides/mcp-ar.html) |
| API discovery | `GET https://omdaa.com/api/v1/mcp/info` |
| API Keys | [dashboard/api-keys](https://omdaa.com/dashboard/api-keys) |
| Publisher namespace | `@omdaa-api` |

## Install (recommended)

1. Open **[omdaa-api on Cursor Directory](https://cursor.directory/plugins/omdaa-api)** → **Add to Cursor**.
2. Or one-click MCP install (uses `Authorization` header — not `?key=` in URL):

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](cursor://anysphere.cursor-deeplink/mcp/install?name=Omdaa%20WhatsApp&config=eyJ0eXBlIjoiaHR0cCIsInVybCI6Imh0dHBzOi8vb21kYWEuY29tL2FwaS92MS9tY3AiLCJoZWFkZXJzIjp7IkF1dGhvcml6YXRpb24iOiJCZWFyZXIgJHtlbnY6T01EQUFfQVBJX0tFWX0ifX0=)

3. Set `OMDAA_API_KEY` in your environment, or paste your key in `headers.Authorization` in Cursor MCP settings.
4. Get API key from [dashboard/api-keys](https://omdaa.com/dashboard/api-keys).
5. Connect WhatsApp: use `create_session` + `get_qr` from MCP, or scan QR in [dashboard/sessions](https://omdaa.com/dashboard/sessions).

## Manual install

Add to Cursor `mcp.json`:

```json
{
  "mcpServers": {
    "omdaa": {
      "type": "http",
      "url": "https://omdaa.com/api/v1/mcp",
      "headers": {
        "Authorization": "Bearer ${env:OMDAA_API_KEY}"
      }
    }
  }
}
```

## Components (Open Plugins)

| Type | Name | Description |
|------|------|-------------|
| MCP Server | `omdaa` | Streamable HTTP MCP → `https://omdaa.com/api/v1/mcp` |
| Rule | `omdaa-whatsapp-mcp` | Guides the agent across the 138-tool catalog |
| Skill | `send-whatsapp` | Workflows: sessions, send, inbox, groups, mail, campaigns |

## Tools (v2.5.0 — 138)

See the generated catalog **[docs/MCP-TOOLS.md](../../docs/MCP-TOOLS.md)** (from committed `docs/mcp/catalog.tools.json`). Highlights:

| Area | Notes |
|------|--------|
| WhatsApp | Sessions, messaging, inbox, groups, bulk, webhooks, media |
| **Omdaa Mail** | **32 MCP tools** + REST guide [docs/mail/README.md](../../docs/mail/README.md) |
| Support | `support_*` ticket tools |
| Geo | Links + analytics |
| Integrations | OpenAI / n8n bots |
| API keys | JWT required for create/revoke/rotate |

Destructive tools require `confirm: true`.

## Production check

Refresh snapshots:

```bash
node scripts/fetch-mcp-catalog.mjs
node scripts/validate-mcp-catalog.mjs
```

Expected: **MCP 2.5.0**, **138** tools (`GET /api/v1/mcp/info`).

## Local test (developers)

```bash
ln -s "$(pwd)" ~/.cursor/plugins/local/omdaa-whatsapp
# Restart Cursor, then set OMDAA_API_KEY
```

## Publish

| Channel | Status / Link |
|---------|----------------|
| Cursor Directory | ✅ [Listed](https://cursor.directory/plugins/omdaa-api) |
| Cursor Marketplace | [Publisher application](https://cursor.com/marketplace/publish) |
| Source | [github.com/omdaapi/omdaa-sdk](https://github.com/omdaapi/omdaa-sdk/tree/main/cursor-plugin/omdaa-whatsapp) |

## License

MIT — Omdaa API ([omdaa.com](https://omdaa.com))
