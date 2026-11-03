---
name: send-whatsapp
description: Control Omdaa WhatsApp + Mail via MCP v2.3 (109 tools) — sessions, QR, messaging, inbox, groups, bulk, polls, Omdaa Mail, webhooks, integrations, profile. Use when the user asks about WhatsApp, mailboxes, or Omdaa account control from Cursor.
---

# Omdaa MCP v2.3 — WhatsApp + Mail (109 tools)

## Prerequisites

1. **API key** — https://omdaa.com/dashboard/api-keys
2. **MCP server** — `omdaa` in Cursor with `Authorization: Bearer` → `https://omdaa.com/api/v1/mcp`
3. **Connected session** (for WhatsApp send) — `create_session` + `get_qr`, or dashboard QR

## Workflows

### Link a WhatsApp session

1. `create_session` (optional `deviceName`)
2. Wait 2–5s → `get_qr` / `regenerate_qr`
3. User scans QR → Linked Devices
4. `get_session_status` / `get_connection_state` until connected
5. Diagnostics if stuck: `get_session_diagnostics`

### Send messages

- Text: `send_text_message`
- Media / voice / sticker / location / contact / reaction
- Buttons / lists / interactive templates / WhatsApp status
- Verify numbers: `check_whatsapp_number`
- Schedule: `schedule_message` · `list_scheduled_messages` · `cancel_scheduled_message`

### Inbox & productivity

- `list_chats` · `get_messages` · `search_messages` · `list_contacts`
- Labels, archive/pin, block, read receipts, typing/recording indicators
- AI assist: `summarize_chat` · `suggest_reply`
- Stats: `get_chat_statistics` · `get_message_stats`

### Groups, polls, bulk

- Groups: `list_groups` · `create_group` · `send_group_message` · participants / invite link
- Polls: `send_poll` · `get_poll_results`
- Bulk: `create_bulk_campaign` · status / pause / resume

### Omdaa Mail

- Mailboxes: `list_mailboxes` · `check_mailbox_availability` · `create_mailbox`
- Credentials / passwords / app passwords
- Folders & messages: list / get / send / mark seen / delete

### Webhooks, integrations, account

- Webhooks including `replay_webhook_delivery`
- Omdaa AI / n8n / Free API / Geo links
- Profile, account stats, MCP usage, `get_health`
- API keys: list OK with API key; create/revoke/rotate need **JWT**

## Safety

- Destructive tools require `confirm: true`
- Never put API keys in URLs — Bearer header only
- Full catalog: `docs/MCP-TOOLS.md` · landing https://omdaa.com/mcp
