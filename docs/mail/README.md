# Omdaa Mail — developer reference (this repository)

**Omdaa Mail** provides `@omdaa.com` / `@omdaa.net` mailboxes with webmail, IMAP/SMTP, REST under `https://omdaa.com/api/v1`, and **32 MCP tools** (part of **MCP 2.5.0 / 138 tools**).

This guide documents **what is publicly available** as of the committed inventories in this repo:

- [`rest-inventory.json`](rest-inventory.json) — **79** REST paths under `/mail` and `/mailboxes` (from [OpenAPI inventory](https://omdaa.net/api/openapi-inventory.json), read-only).
- [`../mcp/catalog.tools.json`](../mcp/catalog.tools.json) — MCP tool schemas for mail operations.
- [`REST_COVERAGE.md`](REST_COVERAGE.md) — per-route matrix (**79** paths / all HTTP methods).

For product overview see [omdaa.com](https://omdaa.com) and [omdaa.net Omdaa Mail](https://omdaa.net/).

## How to integrate

| Layer | Best for | Auth |
|-------|----------|------|
| **REST** `/api/v1/mail*` & `/mailboxes*` | Apps, backends, full control | API key and/or **JWT** (mailbox admin often requires dashboard JWT — see [authentication.md](authentication.md)) |
| **MCP** `POST /api/v1/mcp` | Cursor, Claude, agents | `Authorization: Bearer <API_KEY>` |
| **Official SDKs** | Common routes in Node, PHP, Python, Go | Same as REST |

SDKs in this monorepo expose **`client.mailboxes`** and **`client.mail`** for high-traffic routes; advanced routes (aliases, staged attachments, scheduled send) may require **REST** or **MCP** until SDK coverage expands.

## Documentation map

| Topic | English | العربية |
|-------|---------|---------|
| First steps | [getting-started.md](getting-started.md) | [getting-started.ar.md](getting-started.ar.md) |
| Auth & scopes | [authentication.md](authentication.md) | [authentication.ar.md](authentication.ar.md) |
| Send / compose | [sending.md](sending.md) | [sending.ar.md](sending.ar.md) |
| Attachments | [attachments.md](attachments.md) | [attachments.ar.md](attachments.ar.md) |
| Read / folders | [receiving.md](receiving.md) | [receiving.ar.md](receiving.ar.md) |
| Search & threads | [search-and-threads.md](search-and-threads.md) | — |
| Mailboxes lifecycle | [mailboxes.md](mailboxes.md) | [mailboxes.ar.md](mailboxes.ar.md) |
| Aliases | [aliases.md](aliases.md) | — |
| Send quota | [quotas.md](quotas.md) | [quotas.ar.md](quotas.ar.md) |
| Errors | [errors.md](errors.md) | — |
| Runnable examples | [examples.md](examples.md) & [`../../examples/mail/`](../../examples/mail/) | [examples.ar.md](examples.ar.md) |

## MCP mail tools (32)

Registered on production `tools/list` (names only — see schemas in MCP catalog):

`list_mailboxes`, `check_mailbox_availability`, `create_mailbox`, `delete_mailbox`, `get_mailbox_credentials`, `update_mailbox_password`, `create_mailbox_app_password`, `delete_mailbox_app_password`, `patch_mailbox`, `retry_mailbox_provisioning`, `list_mail_folders`, `list_mail_messages`, `get_mail_message`, `mark_mail_seen`, `delete_mail_message`, `send_mail`, `mail_send_message`, `mail_get_send_quota`, `mail_stage_attachment`, `mail_discard_staged_attachment`, `mail_get_staged_attachment`, `mail_list_scheduled`, `mail_cancel_scheduled`, `mail_reply_message`, `mail_forward_message`, `mail_list_aliases`, `mail_create_alias`, `mail_patch_alias`, `mail_delete_alias`, `mail_get_forwarding`, `mail_update_forwarding`, `workspace_get_mail_summary`, plus account/support helpers often used with mail workflows.

Full tables: [`../MCP-TOOLS.md`](../MCP-TOOLS.md) → **Omdaa Mail**.

## REST surface (summary)

The committed [`rest-inventory.json`](rest-inventory.json) lists every `/mail` and `/mailboxes` path from the public OpenAPI inventory, including (non-exhaustive):

- **Mailboxes:** create, patch, password, app-passwords, credentials, availability.
- **Folders & messages:** list/read/move/star/seen/delete, export.
- **Compose:** `POST /mail/send`, drafts, scheduled send/cancel.
- **Attachments:** stage / discard / fetch staged IDs before send.
- **Aliases & forwarding:** CRUD aliases, get/update forwarding.
- **Contacts, filters, labels, vacation, signatures** (webmail parity APIs).
- **Quota / limits:** compose limits, send quota (also exposed via MCP `mail_get_send_quota`).

Paths under `/email/*` in the platform OpenAPI (campaigns, templates, tracking) are **separate product APIs** — not the same as personal **Omdaa Mail** `@omdaa.com` mailboxes. See [`../services/SERVICE_COVERAGE.md`](../services/SERVICE_COVERAGE.md).

## SDK coverage in this repo (1.2.0)

| SDK | `mailboxes` | `mail` (messages) | Notes |
|-----|-------------|-------------------|--------|
| **Node** `@omdaafreeapi/omdaa-api-client` | ✅ lifecycle subset | ✅ folders, messages, send, draft, move, attachments GET | No alias/schedule helpers yet — use REST/MCP |
| **PHP** `omdaa/omdaa-php` | ✅ | ✅ same as Node | |
| **Python** `omdaa-api-client` | ✅ | ✅ list/send/delete (narrower than Node) | |
| **Go** `packages/omdaa-go` | partial via generic resources | Email resource for `/email/send` — prefer REST/MCP for `/mail/*` | |
| **Laravel** | Facade to PHP client | same | |

Breaking changes are avoided; new SDK methods should be additive in a future semver release.