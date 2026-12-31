---
name: send-whatsapp
description: Control Omdaa WhatsApp + Mail via MCP v2.5.0 (138 tools) — sessions, QR, messaging, inbox, groups, bulk, Omdaa Mail, support, geo, webhooks, integrations. Use when the user asks about WhatsApp, mailboxes, or Omdaa account control from Cursor.
---

# Omdaa MCP v2.5.0 — WhatsApp + Mail (138 tools)

- HTTP MCP: `POST https://omdaa.com/api/v1/mcp` with Bearer API key.
- Tool catalog: `docs/MCP-TOOLS.md` in `omdaapi/omdaa-sdk`.
- Mail workflows: `docs/mail/` and MCP mail tools (`send_mail`, `mail_stage_attachment`, `mail_get_send_quota`, …).
- WhatsApp send flow: `create_session` → `get_qr` → `send_text_message`.
- Use `confirm: true` for destructive mailbox/session operations.