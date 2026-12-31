# Omdaa MCP tool catalog

**Version:** `2.5.0` · **Tools:** **138** · **Prompts:** **4** · **Resources:** **6** · **Protocol:** `2025-06-18`
**Endpoint:** `https://omdaa.com/api/v1/mcp` · **Discovery:** `GET https://omdaa.com/api/v1/mcp/info`

This file is **generated** from committed snapshots in [`docs/mcp/`](mcp/). Regenerate with:

```bash
node scripts/fetch-mcp-catalog.mjs
node scripts/generate-mcp-tools-doc.mjs
```

Auth: `Authorization: Bearer <API_KEY>` for `tools/call` (JWT required for `create_api_key`, `revoke_api_key`, `rotate_api_key`). Public discovery: `tools/list`, `prompts/*`, `resources/*`.

Destructive tools require `confirm: true`.

## Summary by area

| Area | Count |
|------|------:|
| Sessions & connection | 18 |
| Messaging & inbox | 32 |
| Media, buttons, status & polls | 13 |
| Groups | 6 |
| Bulk & templates | 4 |
| Webhooks | 7 |
| Omdaa Mail | 28 |
| Integrations (AI / n8n / Free API) | 9 |
| Geo links | 6 |
| Support | 4 |
| Account, workspace & API keys | 10 |
| Other | 1 |
| **Total** | **138** |

## Prompts

- `connect_whatsapp_session`
- `send_whatsapp_text`
- `setup_webhook`
- `omdaa_mail_quickstart`

## Resources

- `omdaa://docs/mcp-overview`
- `omdaa://docs/tool-catalog`
- `omdaa://docs/auth`
- `omdaa://links/dashboard`
- `omdaa://docs/mail-send-quota`
- `omdaa://docs/api-key-scopes`

## Sessions & connection (18)

| Tool | Description | Input |
|------|-------------|-------|
| `clear_session_cache` | Clear Redis session status/health cache (not auth store). | **required:** `sessionId` |
| `create_session` | Create a new WhatsApp session. Returns sessionId. Then call get_qr to retrieve the QR code for scanning with WhatsApp mobile app. | optional: `deviceName`, `phoneNumber` |
| `delete_session` | Permanently delete a WhatsApp session and related data. Requires confirm=true. | **required:** `sessionId`, `confirm` |
| `get_connection_state` | Get Evolution-compatible connection state for a session (open / connecting / close). | **required:** `sessionId` |
| `get_geo_link_sessions` | Paginated tracking sessions for a Geo link. | **required:** `linkId` · optional: `page`, `limit` |
| `get_qr` | Get QR code for a session (JSON with qrCode data URL / imageUrl). Scan with WhatsApp → Linked Devices. Wait a few seconds after create_session if QR is not ready yet, then retry. | **required:** `sessionId` · optional: `regenerate` |
| `get_session_diagnostics` | Connection, QR, proxy, and handler health snapshot for a session. | **required:** `sessionId` |
| `get_session_status` | Get live connection status for a WhatsApp session (open, connecting, close). | **required:** `sessionId` |
| `list_sessions` | List all WhatsApp sessions for the authenticated user. Returns sessionId, status, and connection state. | no parameters |
| `logout_session` | Logout WhatsApp session (unlink device) but keep the session record in the database. | **required:** `sessionId` |
| `pause_session` | Pause auto-reconnect/QR for a session until the user requests QR again. | **required:** `sessionId` |
| `regenerate_qr` | Force regenerate QR for a session (alias of get_qr with regenerate=true). | **required:** `sessionId` |
| `remove_proxy` | Remove proxy configuration from a WhatsApp session. | **required:** `sessionId` |
| `reset_qr_limit` | Reset QR regeneration attempt counter for a session. | **required:** `sessionId` |
| `restart_session` | Restart a WhatsApp session (close socket and reconnect). | **required:** `sessionId` |
| `set_presence` | Set WhatsApp presence for a connected session (available, unavailable, composing, recording, paused). | **required:** `sessionId`, `presence` |
| `set_proxy` | Set and persist an HTTP/HTTPS proxy for a WhatsApp session (tests connectivity first). | **required:** `sessionId`, `host`, `port` · optional: `protocol`, `username`, `password` |
| `update_session_settings` | Update session settings (rejectCall, msgCall, groupsIgnore, alwaysOnline, readMessages, readStatus, syncFullHistory). | **required:** `sessionId`, `settings` |

## Messaging & inbox (32)

| Tool | Description | Input |
|------|-------------|-------|
| `archive_chat` | Archive or unarchive a chat. | **required:** `sessionId`, `jid` · optional: `archive` |
| `assign_label_to_message` | Assign a label to a stored message. | **required:** `labelId`, `messageId` |
| `block_contact` | Block or unblock a contact. | **required:** `sessionId`, `jid` · optional: `block` |
| `cancel_scheduled_message` | Cancel a pending scheduled message. | **required:** `scheduledMessageId` |
| `delete_mail_message` | Delete an email by IMAP UID from a folder. | **required:** `uid` · optional: `mailboxId`, `folder` |
| `forward_message` | Forward a stored message to one or more recipients. | **required:** `sessionId`, `messageId`, `to` |
| `get_chat_statistics` | Message statistics for a chat JID. | **required:** `sessionId`, `jid` |
| `get_contact_info` | Get contact profile info from WhatsApp. | **required:** `sessionId`, `jid` |
| `get_mail_message` | Read a single email by IMAP UID in a folder. | **required:** `uid` · optional: `mailboxId`, `folder` |
| `get_message_stats` | Account message statistics (sent/received counts). | optional: `days` |
| `get_messages` | Get messages for a chat (remoteJid) or recent received/sent messages. Provide remoteJid for a chat, or direction=received\|sent. | optional: `remoteJid`, `sessionId`, `direction`, `limit`, `skip` |
| `list_chats` | List recent WhatsApp chats for the user (optionally filter by sessionId). | optional: `sessionId`, `limit` |
| `list_contacts` | List contacts from connected WhatsApp session(s). | optional: `sessionId` |
| `list_labels` | List CRM labels for the account. | no parameters |
| `list_mail_messages` | List email messages in a folder (default INBOX). Supports page, limit, search. | optional: `mailboxId`, `folder`, `page`, `limit`, `search` |
| `list_message_templates` | List user message templates (Omdaa template library). | optional: `page`, `limit`, `category` |
| `list_scheduled_messages` | List scheduled messages for the account. | optional: `status`, `page`, `limit` |
| `mark_chat_read` | Mark all messages in a chat as read. | **required:** `sessionId`, `jid` |
| `pin_chat` | Pin or unpin a chat. | **required:** `sessionId`, `jid` · optional: `pin` |
| `render_message_template` | Render template with variables (preview text). | **required:** `templateId` · optional: `variables` |
| `schedule_message` | Schedule a text message for future delivery. | **required:** `sessionId`, `to`, `message`, `scheduledTime` · optional: `replyTo` |
| `search_messages` | Search message text/captions for the authenticated user. | **required:** `query` · optional: `limit`, `skip` |
| `send_contact` | Send a contact card (vCard). | **required:** `sessionId`, `to`, `contact` |
| `send_group_message` | Send text message to a WhatsApp group. | **required:** `sessionId`, `groupId`, `message` |
| `send_list_message` | Send WhatsApp interactive list message (sections + rows). | **required:** `sessionId`, `to`, `title`, `buttonText`, `sections` · optional: `description`, `footerText` |
| `send_read_receipt` | Send read receipt for a specific message. | **required:** `sessionId`, `jid`, `messageKey` |
| `send_recording_indicator` | Send voice recording indicator in a chat. | **required:** `sessionId`, `jid` · optional: `isRecording` |
| `send_text_message` | Send a text WhatsApp message from a connected session. Requires sessionId, recipient phone/JID, and message text. | **required:** `sessionId`, `to`, `message` |
| `send_typing_indicator` | Send typing indicator in a chat. | **required:** `sessionId`, `jid` · optional: `isTyping` |
| `suggest_reply` | Suggest 3 short reply options based on recent chat messages (heuristic; use OpenAI bot for full AI). | **required:** `jid` · optional: `limit` |
| `summarize_chat` | Summarize recent messages in a chat (text rollup for AI agents). | **required:** `jid` · optional: `sessionId`, `limit` |
| `sync_contacts` | Sync WhatsApp contacts from a connected session into Omdaa DB. | **required:** `sessionId` |

## Media, buttons, status & polls (13)

| Tool | Description | Input |
|------|-------------|-------|
| `get_bulk_job_status` | Get bulk campaign job status. | **required:** `bulkJobId` |
| `get_poll_results` | Get stored poll results by poll message id (from your account messages). | **required:** `pollId` |
| `mail_forward_message` | Forward a message by UID to new recipients (shared quota). | **required:** `uid`, `to` · optional: `mailboxId`, `folder`, `cc`, `text`, `html`, `idempotencyKey` |
| `send_buttons` | Send interactive WhatsApp buttons (max 3 reply buttons). Requires title/text and buttons array with displayText. | **required:** `sessionId`, `to`, `buttons` · optional: `title`, `text`, `description`, `footer`, `thumbnailUrl` |
| `send_interactive_template` | Send Evolution-style interactive template buttons message. | **required:** `sessionId`, `to`, `templateButtons` |
| `send_location` | Send a location pin. | **required:** `sessionId`, `to`, `latitude`, `longitude` · optional: `name` |
| `send_media` | Send image, video, audio, or document via URL or base64. Provide mediaUrl OR mediaBase64, plus type (image\|video\|audio\|document). | **required:** `sessionId`, `to`, `type` · optional: `mediaUrl`, `mediaBase64`, `caption`, `fileName`, `mimetype` |
| `send_poll` | Send a WhatsApp poll (2–12 options). | **required:** `sessionId`, `to`, `question`, `options` |
| `send_reaction` | React to a message with an emoji. | **required:** `sessionId`, `to`, `messageId`, `reaction` · optional: `remoteJid`, `fromMe` |
| `send_sticker` | Send sticker via HTTPS URL or base64 webp. | **required:** `sessionId`, `to` · optional: `stickerUrl`, `stickerBase64` |
| `send_voice_note` | Send voice note (PTT audio) via URL or base64. | **required:** `sessionId`, `to` · optional: `mediaUrl`, `mediaBase64` |
| `send_whatsapp_status` | Post a WhatsApp status (text or media). | **required:** `sessionId`, `statusType` · optional: `text`, `mediaUrl`, `mediaBase64`, `caption` |
| `support_update_ticket_status` | Update support ticket status (owner only). Use closed to resolve. | **required:** `ticketId`, `status` |

## Groups (6)

| Tool | Description | Input |
|------|-------------|-------|
| `add_group_participants` | Add participants to a group. | **required:** `sessionId`, `groupId`, `participants` |
| `create_group` | Create a WhatsApp group. | **required:** `sessionId`, `subject`, `participants` |
| `get_group_details` | Get WhatsApp group metadata. | **required:** `sessionId`, `groupId` |
| `get_group_invite_link` | Get group invite link code/URL. | **required:** `sessionId`, `groupId` |
| `list_groups` | List WhatsApp groups from connected session(s). Optional sessionId filter. | optional: `sessionId` |
| `remove_group_participants` | Remove participants from a group. | **required:** `sessionId`, `groupId`, `participants` |

## Bulk & templates (4)

| Tool | Description | Input |
|------|-------------|-------|
| `create_bulk_campaign` | Queue bulk send to multiple phone numbers (same message). | **required:** `sessionId`, `recipients`, `message` · optional: `delayMs` |
| `pause_bulk_job` | Pause bulk queue processing. | **required:** `bulkJobId` |
| `resume_bulk_job` | Resume bulk queue processing. | **required:** `bulkJobId` |
| `send_from_template` | Send WhatsApp message from a saved template. | **required:** `templateId`, `sessionId`, `to` · optional: `variables` |

## Webhooks (7)

| Tool | Description | Input |
|------|-------------|-------|
| `get_webhook_config` | Get account webhook configuration (URL, events, enabled). Optional sessionId also returns session-level webhook fields if present. | optional: `sessionId` |
| `get_webhook_stats` | Get webhook delivery statistics for the account. | no parameters |
| `list_webhook_events` | List recent webhook delivery attempts. | optional: `limit`, `skip`, `status`, `event` |
| `remove_webhook` | Remove account webhook configuration. Requires confirm=true. | **required:** `confirm` |
| `replay_webhook_delivery` | Re-send a past webhook event payload to your configured URL. | **required:** `webhookEventId` |
| `set_webhook` | Set account webhook URL, secret, and events. | optional: `url`, `secret`, `events`, `enabled`, `byEvents` |
| `test_webhook` | Send a signed test webhook event (no WhatsApp session required). | no parameters |

## Omdaa Mail (28)

| Tool | Description | Input |
|------|-------------|-------|
| `check_mailbox_availability` | Check if a mailbox username is available on omdaa.com or omdaa.net before creation. | **required:** `username`, `domain` |
| `create_mailbox` | Create a free Omdaa Mail mailbox. Requires verified account email. Returns password once. Use generatePassword=true to auto-generate. | **required:** `username`, `domain` · optional: `displayName`, `password`, `generatePassword` |
| `create_mailbox_app_password` | Create a named app password (rotates mailbox password on server). Returns plaintext password once. | **required:** `mailboxId`, `name` |
| `delete_mailbox` | Permanently delete an Omdaa Mail mailbox. Requires confirm=true. | **required:** `mailboxId`, `confirm` |
| `delete_mailbox_app_password` | Revoke a named mailbox app password entry (rotates server password if active). | **required:** `mailboxId`, `appPasswordId` |
| `get_mailbox_credentials` | Get IMAP/SMTP credentials for a mailbox (address + password + server settings). Sensitive — use carefully. | **required:** `mailboxId` |
| `list_mail_folders` | List IMAP folders for a mailbox (INBOX, Sent, Drafts, etc.). | optional: `mailboxId` |
| `list_mailboxes` | List Omdaa Mail mailboxes for the account (personal cap typically 25/account on @omdaa.com/@omdaa.net — separate from Workspace org limits). Returns used/limit, domains, and webmail URL. Use workspace_get_mail_summary for org domain/mailbox caps (25/25/5). | no parameters |
| `mail_cancel_scheduled` | Cancel a pending scheduled send job owned by the user. | **required:** `jobId` |
| `mail_create_alias` | Create a mailbox alias (localPart@domain). | **required:** `localPart` · optional: `mailboxId` |
| `mail_delete_alias` | Delete a mailbox alias. | **required:** `aliasId` · optional: `mailboxId` |
| `mail_discard_staged_attachment` | Remove a staged attachment before send (frees staging quota). | **required:** `attachmentId` |
| `mail_get_forwarding` | Get Sieve forwarding settings for a mailbox. | optional: `mailboxId` |
| `mail_get_send_quota` | Account-wide outbound mail send quota (rolling 60 minutes). Shared across all mailboxes, API and MCP. | no parameters |
| `mail_get_staged_attachment` | Metadata for a staged outbound attachment (after mail_stage_attachment). | **required:** `attachmentId` |
| `mail_list_aliases` | List Sieve aliases for a mailbox (does not create separate send quota). | optional: `mailboxId` |
| `mail_list_scheduled` | List scheduled outbound mail jobs for the authenticated account. | optional: `mailboxId`, `status`, `page`, `limit` |
| `mail_patch_alias` | Enable or disable an alias by id. | **required:** `aliasId`, `enabled` · optional: `mailboxId` |
| `mail_reply_message` | Reply to a message by UID (uses shared 100/hour send quota). | **required:** `uid` · optional: `mailboxId`, `folder`, `text`, `html`, `idempotencyKey` |
| `mail_send_message` | Alias of send_mail — same account-wide 100/hour quota. | **required:** `to` · optional: `mailboxId`, `subject`, `text`, `html`, `scheduledAt`, `idempotencyKey` |
| `mail_stage_attachment` | Stage an outbound mail attachment for send_mail (base64 or https contentUrl). Returns attachmentId for stagedAttachmentIds. | **required:** `mailboxId`, `filename` · optional: `contentBase64`, `contentUrl`, `contentType` |
| `mail_update_forwarding` | Update forwarding destinations (redirect via Sieve). | optional: `mailboxId`, `enabled`, `destinations`, `keepLocalCopy` |
| `mark_mail_seen` | Mark an email as read/unread by UID. | **required:** `uid` · optional: `mailboxId`, `folder`, `seen` |
| `patch_mailbox` | Update mailbox display name and optional push notification settings. | **required:** `mailboxId` · optional: `displayName`, `pushWatchEnabled`, `pushNotifyHidePreview` |
| `retry_mailbox_provisioning` | Retry docker-mailserver provisioning for pending/failed mailboxes. | **required:** `mailboxId` |
| `send_mail` | Send email from an Omdaa Mail mailbox. Account-wide limit: 100 logical sends/hour (rolling). Requires to + subject + text or html. | **required:** `to` · optional: `mailboxId`, `cc`, `bcc`, `subject`, `text`, `html`, `fromName`, `replyTo`… |
| `update_mailbox_password` | Rotate mailbox login password on mail.omdaa.com. Use generatePassword=true for auto-generated password. | **required:** `mailboxId` · optional: `password`, `generatePassword` |
| `workspace_get_mail_summary` | Mail workspace summary: domains, limits (25/25/5), verification. | no parameters |

## Integrations (AI / n8n / Free API) (9)

| Tool | Description | Input |
|------|-------------|-------|
| `get_free_api_config` | Get Free API config snapshot (keys prefixes, webhook, session). | no parameters |
| `get_free_outbox_stats` | Get Free API outbox delivery statistics. | no parameters |
| `list_integrations` | Platform integration status (n8n, Omdaa AI, free API, event bus, etc.). | no parameters |
| `list_n8n_bots` | List n8n bots for a session. | **required:** `sessionId` |
| `list_openai_bots` | List Omdaa AI / OpenAI bots for a session. | **required:** `sessionId` |
| `test_n8n_bot` | Test n8n bot webhook connectivity. | **required:** `botId` |
| `test_openai_bot` | Send a short test prompt to an Omdaa AI bot. | **required:** `botId` |
| `upsert_n8n_bot` | Create or update an n8n bot. Pass botId to update; otherwise create (requires sessionId + webhookUrl). | optional: `botId`, `sessionId`, `webhookUrl`, `enabled`, `description`, `basicAuthUser`, `basicAuthPass` |
| `upsert_openai_bot` | Create or update an Omdaa AI bot. Pass botId to update; otherwise create (requires sessionId + model). | optional: `botId`, `sessionId`, `model`, `provider`, `systemPrompt`, `enabled`, `temperature`, `maxTokens`… |

## Geo links (6)

| Tool | Description | Input |
|------|-------------|-------|
| `create_geo_link` | Create a Geo tracking link (title required). | **required:** `title` · optional: `description`, `destinationUrl`, `code` |
| `delete_geo_link` | Delete a Geo tracking link. Requires confirm=true. | **required:** `linkId`, `confirm` |
| `get_geo_link_analytics` | Per-link Geo analytics (sessions by day, status breakdown, recent sessions). | **required:** `linkId` · optional: `days` |
| `get_geo_stats` | Account-wide Geo link analytics summary (clicks, consents, active sessions). | no parameters |
| `list_geo_links` | List Geo tracking links for the account. | optional: `limit`, `page` |
| `update_geo_link` | Update an owned Geo tracking link (title, destination, active flag, etc.). | **required:** `linkId` · optional: `title`, `description`, `destinationUrl`, `isActive`, `expiresAt` |

## Support (4)

| Tool | Description | Input |
|------|-------------|-------|
| `support_create_ticket` | Open a new support ticket. | **required:** `subject`, `message` · optional: `category`, `priority` |
| `support_get_ticket` | Get a support ticket and messages (owner only). | **required:** `ticketId` |
| `support_list_tickets` | List support tickets for the authenticated user. | no parameters |
| `support_reply_ticket` | Reply to an existing support ticket (owner only). | **required:** `ticketId`, `message` |

## Account, workspace & API keys (10)

| Tool | Description | Input |
|------|-------------|-------|
| `account_get_profile` | Current authenticated user profile (no secrets). | no parameters |
| `create_api_key` | Create an API key. JWT auth only (not callable with an API key). Returns plaintext key once. | **required:** `name` · optional: `description`, `permissions`, `expiresAt` |
| `get_account_stats` | Dashboard/account usage stats (sessions, messages, plan usage). | no parameters |
| `get_health` | Get Omdaa API health status and version (no session required). | no parameters |
| `get_mcp_usage` | MCP usage stats for this account (tool call counts / recent events). | no parameters |
| `get_profile` | Get authenticated user profile (no password/secrets). | no parameters |
| `list_api_keys` | List API keys (prefix + metadata only — never full secrets). | no parameters |
| `revoke_api_key` | Revoke an API key. JWT auth only. Requires confirm=true. | **required:** `keyId`, `confirm` · optional: `reason` |
| `rotate_api_key` | Rotate an API key. JWT auth only. Returns new plaintext key once. | **required:** `keyId` |
| `update_profile` | Update safe profile fields: name, phone, username, avatar. | optional: `name`, `phone`, `username`, `avatar` |

## Other (1)

| Tool | Description | Input |
|------|-------------|-------|
| `check_whatsapp_number` | Check if phone numbers are registered on WhatsApp. Requires a connected session. Returns exists + jid per number. | **required:** `sessionId`, `numbers` |

---

_Generated at 2026-12-31T04:54:01.037Z from production read-only MCP._
