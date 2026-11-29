# Omdaa MCP tool catalog

**Version:** `2.4.0` · **Tools:** **109** · **Prompts:** **4** · **Resources:** **4** · Endpoint: `https://omdaa.com/api/v1/mcp`

Generated from production tool definitions in `omdaa-main` backend (`mcp.tools.js` + `mcp.tools-ext.js`).

Auth: `Authorization: Bearer <API_KEY>` for `tools/call` (or JWT for privileged key operations). Discovery (`tools/list`, `prompts/*`, `resources/*`) is public.

Destructive operations require `confirm: true`.

## Summary

| Area | Count |
|------|------:|
| Sessions & connection | 17 |
| Messaging, inbox & AI assist | 34 |
| Media, buttons & status | 4 |
| Polls | 2 |
| Groups | 7 |
| Bulk campaigns | 4 |
| Webhooks | 7 |
| Omdaa Mail | 13 |
| Integrations (AI / n8n / Free API) | 9 |
| Geo links | 3 |
| Account & health | 5 |
| API keys | 4 |
| **Total** | **109** |

## Sessions & connection (17)

| Tool | Description |
|------|-------------|
| `list_sessions` | List all WhatsApp sessions for the authenticated user. Returns sessionId, status, and connection state. |
| `create_session` | Create a new WhatsApp session. Returns sessionId. Then call get_qr to retrieve the QR code for scanning with WhatsApp mobile app. |
| `get_qr` | Get QR code for a session (JSON with qrCode data URL / imageUrl). Scan with WhatsApp → Linked Devices. Wait a few seconds after create_session if QR is not ready yet, then retry. |
| `regenerate_qr` | Force regenerate QR for a session (alias of get_qr with regenerate=true). |
| `get_session_status` | Get live connection status for a WhatsApp session (open, connecting, close). |
| `delete_session` | Permanently delete a WhatsApp session and related data. Requires confirm=true. |
| `logout_session` | Logout WhatsApp session (unlink device) but keep the session record in the database. |
| `pause_session` | Pause auto-reconnect/QR for a session until the user requests QR again. |
| `restart_session` | Restart a WhatsApp session (close socket and reconnect). |
| `get_connection_state` | Get Evolution-compatible connection state for a session (open / connecting / close). |
| `set_presence` | Set WhatsApp presence for a connected session (available, unavailable, composing, recording, paused). |
| `update_session_settings` | Update session settings (rejectCall, msgCall, groupsIgnore, alwaysOnline, readMessages, readStatus, syncFullHistory). |
| `set_proxy` | Set and persist an HTTP/HTTPS proxy for a WhatsApp session (tests connectivity first). |
| `remove_proxy` | Remove proxy configuration from a WhatsApp session. |
| `clear_session_cache` | Clear Redis session status/health cache (not auth store). |
| `reset_qr_limit` | Reset QR regeneration attempt counter for a session. |
| `get_session_diagnostics` | Connection, QR, proxy, and handler health snapshot for a session. |

## Messaging, inbox & AI assist (34)

| Tool | Description |
|------|-------------|
| `send_text_message` | Send a text WhatsApp message from a connected session. Requires sessionId, recipient phone/JID, and message text. |
| `list_chats` | List recent WhatsApp chats for the user (optionally filter by sessionId). |
| `get_messages` | Get messages for a chat (remoteJid) or recent received/sent messages. Provide remoteJid for a chat, or direction=received\|sent. |
| `search_messages` | Search message text/captions for the authenticated user. |
| `list_contacts` | List contacts from connected WhatsApp session(s). |
| `send_list_message` | Send WhatsApp interactive list message (sections + rows). |
| `send_location` | Send a location pin. |
| `send_contact` | Send a contact card (vCard). |
| `send_voice_note` | Send voice note (PTT audio) via URL or base64. |
| `send_sticker` | Send sticker via HTTPS URL or base64 webp. |
| `send_reaction` | React to a message with an emoji. |
| `forward_message` | Forward a stored message to one or more recipients. |
| `schedule_message` | Schedule a text message for future delivery. |
| `list_scheduled_messages` | List scheduled messages for the account. |
| `cancel_scheduled_message` | Cancel a pending scheduled message. |
| `mark_chat_read` | Mark all messages in a chat as read. |
| `send_read_receipt` | Send read receipt for a specific message. |
| `send_typing_indicator` | Send typing indicator in a chat. |
| `send_recording_indicator` | Send voice recording indicator in a chat. |
| `list_message_templates` | List user message templates (Omdaa template library). |
| `render_message_template` | Render template with variables (preview text). |
| `send_from_template` | Send WhatsApp message from a saved template. |
| `list_labels` | List CRM labels for the account. |
| `assign_label_to_message` | Assign a label to a stored message. |
| `sync_contacts` | Sync WhatsApp contacts from a connected session into Omdaa DB. |
| `get_contact_info` | Get contact profile info from WhatsApp. |
| `archive_chat` | Archive or unarchive a chat. |
| `pin_chat` | Pin or unpin a chat. |
| `block_contact` | Block or unblock a contact. |
| `get_chat_statistics` | Message statistics for a chat JID. |
| `get_message_stats` | Account message statistics (sent/received counts). |
| `summarize_chat` | Summarize recent messages in a chat (text rollup for AI agents). |
| `suggest_reply` | Suggest 3 short reply options based on recent chat messages (heuristic; use OpenAI bot for full AI). |
| `send_interactive_template` | Send Evolution-style interactive template buttons message. |

## Media, buttons & status (4)

| Tool | Description |
|------|-------------|
| `send_media` | Send image, video, audio, or document via URL or base64. Provide mediaUrl OR mediaBase64, plus type (image\|video\|audio\|document). |
| `send_buttons` | Send interactive WhatsApp buttons (max 3 reply buttons). Requires title/text and buttons array with displayText. |
| `check_whatsapp_number` | Check if phone numbers are registered on WhatsApp. Requires a connected session. Returns exists + jid per number. |
| `send_whatsapp_status` | Post a WhatsApp status (text or media). |

## Polls (2)

| Tool | Description |
|------|-------------|
| `send_poll` | Send a WhatsApp poll (2–12 options). |
| `get_poll_results` | Get stored poll results by poll message id (from your account messages). |

## Groups (7)

| Tool | Description |
|------|-------------|
| `list_groups` | List WhatsApp groups from connected session(s). Optional sessionId filter. |
| `get_group_details` | Get WhatsApp group metadata. |
| `send_group_message` | Send text message to a WhatsApp group. |
| `create_group` | Create a WhatsApp group. |
| `add_group_participants` | Add participants to a group. |
| `remove_group_participants` | Remove participants from a group. |
| `get_group_invite_link` | Get group invite link code/URL. |

## Bulk campaigns (4)

| Tool | Description |
|------|-------------|
| `create_bulk_campaign` | Queue bulk send to multiple phone numbers (same message). |
| `get_bulk_job_status` | Get bulk campaign job status. |
| `pause_bulk_job` | Pause bulk queue processing. |
| `resume_bulk_job` | Resume bulk queue processing. |

## Webhooks (7)

| Tool | Description |
|------|-------------|
| `get_webhook_config` | Get account webhook configuration (URL, events, enabled). Optional sessionId also returns session-level webhook fields if present. |
| `set_webhook` | Set account webhook URL, secret, and events. |
| `test_webhook` | Send a signed test webhook event (no WhatsApp session required). |
| `remove_webhook` | Remove account webhook configuration. Requires confirm=true. |
| `list_webhook_events` | List recent webhook delivery attempts. |
| `get_webhook_stats` | Get webhook delivery statistics for the account. |
| `replay_webhook_delivery` | Re-send a past webhook event payload to your configured URL. |

## Omdaa Mail (13)

| Tool | Description |
|------|-------------|
| `list_mailboxes` | List free Omdaa Mail mailboxes for the account (up to 5 lifetime). Returns used/limit, domains, and webmail URL. |
| `check_mailbox_availability` | Check if a mailbox username is available on omdaa.com or omdaa.net before creation. |
| `create_mailbox` | Create a free Omdaa Mail mailbox. Requires verified account email. Returns password once. Use generatePassword=true to auto-generate. |
| `delete_mailbox` | Permanently delete an Omdaa Mail mailbox. Requires confirm=true. |
| `get_mailbox_credentials` | Get IMAP/SMTP credentials for a mailbox (address + password + server settings). Sensitive — use carefully. |
| `update_mailbox_password` | Rotate mailbox login password on mail.omdaa.com. Use generatePassword=true for auto-generated password. |
| `create_mailbox_app_password` | Create a named app password (rotates mailbox password on server). Returns plaintext password once. |
| `list_mail_folders` | List IMAP folders for a mailbox (INBOX, Sent, Drafts, etc.). |
| `list_mail_messages` | List email messages in a folder (default INBOX). Supports page, limit, search. |
| `get_mail_message` | Read a single email by IMAP UID in a folder. |
| `send_mail` | Send email from an Omdaa Mail mailbox via SMTP. Rate limited per account. Requires to + subject + text or html. |
| `mark_mail_seen` | Mark an email as read/unread by UID. |
| `delete_mail_message` | Delete an email by IMAP UID from a folder. |

## Integrations (AI / n8n / Free API) (9)

| Tool | Description |
|------|-------------|
| `list_integrations` | Platform integration status (n8n, Omdaa AI, free API, event bus, etc.). |
| `list_openai_bots` | List Omdaa AI / OpenAI bots for a session. |
| `upsert_openai_bot` | Create or update an Omdaa AI bot. Pass botId to update; otherwise create (requires sessionId + model). |
| `test_openai_bot` | Send a short test prompt to an Omdaa AI bot. |
| `list_n8n_bots` | List n8n bots for a session. |
| `upsert_n8n_bot` | Create or update an n8n bot. Pass botId to update; otherwise create (requires sessionId + webhookUrl). |
| `test_n8n_bot` | Test n8n bot webhook connectivity. |
| `get_free_api_config` | Get Free API config snapshot (keys prefixes, webhook, session). |
| `get_free_outbox_stats` | Get Free API outbox delivery statistics. |

## Geo links (3)

| Tool | Description |
|------|-------------|
| `list_geo_links` | List Geo tracking links for the account. |
| `create_geo_link` | Create a Geo tracking link (title required). |
| `delete_geo_link` | Delete a Geo tracking link. Requires confirm=true. |

## Account & health (5)

| Tool | Description |
|------|-------------|
| `get_profile` | Get authenticated user profile (no password/secrets). |
| `update_profile` | Update safe profile fields: name, phone, username, avatar. |
| `get_account_stats` | Dashboard/account usage stats (sessions, messages, plan usage). |
| `get_mcp_usage` | MCP usage stats for this account (tool call counts / recent events). |
| `get_health` | Get Omdaa API health status and version (no session required). |

## API keys (4)

| Tool | Description |
|------|-------------|
| `list_api_keys` | List API keys (prefix + metadata only — never full secrets). |
| `create_api_key` | Create an API key. JWT auth only (not callable with an API key). Returns plaintext key once. |
| `revoke_api_key` | Revoke an API key. JWT auth only. Requires confirm=true. |
| `rotate_api_key` | Rotate an API key. JWT auth only. Returns new plaintext key once. |

