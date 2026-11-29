# Omdaa WhatsApp MCP — Cursor Plugin

Free forever WhatsApp + Mail MCP server for [Cursor](https://cursor.com). Link sessions, send messages, manage inbox/groups/campaigns, Omdaa Mail, webhooks, and account integrations — from the agent.

**Wassenger MCP alternative** — no Enterprise plan · **MCP v2.4.0** · **109 tools** + prompts/resources · WhatsApp + Omdaa Mail · **Secure Bearer auth**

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
| Rule | `omdaa-whatsapp-mcp` | Guides the agent across the 109-tool catalog |
| Skill | `send-whatsapp` | Workflows: sessions, send, inbox, groups, mail, campaigns |

## Tools (v2.4.0 — 109)

| Area | Tools (sample) |
|------|----------------|
| Sessions & connection (17) | `list_sessions` · `create_session` · `get_qr` · `regenerate_qr` · `get_session_status` · `restart_session` · `set_proxy` · `get_session_diagnostics` · … |
| Messaging, inbox & AI (34) | `send_text_message` · `list_chats` · `get_messages` · `schedule_message` · `send_from_template` · `summarize_chat` · `suggest_reply` · … |
| Media, buttons & status (4) | `send_media` · `send_buttons` · `check_whatsapp_number` · `send_whatsapp_status` |
| Polls (2) | `send_poll` · `get_poll_results` |
| Groups (7) | `list_groups` · `create_group` · `send_group_message` · `add_group_participants` · … |
| Bulk campaigns (4) | `create_bulk_campaign` · `get_bulk_job_status` · `pause_bulk_job` · `resume_bulk_job` |
| Webhooks (7) | `get_webhook_config` · `set_webhook` · `test_webhook` · `replay_webhook_delivery` · … |
| Omdaa Mail (13) | `list_mailboxes` · `create_mailbox` · `send_mail` · `list_mail_messages` · … |
| Integrations (9) | Omdaa AI · n8n bots · Free API config/stats |
| Geo links (3) | `list_geo_links` · `create_geo_link` · `delete_geo_link` |
| Account & health (5) | `get_profile` · `update_profile` · `get_account_stats` · `get_mcp_usage` · `get_health` |
| API keys (4) | `list_api_keys` · create/revoke/rotate (**JWT only** for mutations) |

Full names + descriptions: **[docs/MCP-TOOLS.md](../../docs/MCP-TOOLS.md)**.

Destructive tools require `confirm: true`.

## Production check (2026-11-03)

Verified against production catalog in Omdaa backend:

- MCP health payload → `mcp: 2.4.0`
- Tool registry → **109** tools (`MCP_TOOLS_BASE` 61 + extension 47 + health)
- Coverage includes Mail, Groups, Bulk, Polls, AI assist (`summarize_chat` / `suggest_reply`), session diagnostics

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
