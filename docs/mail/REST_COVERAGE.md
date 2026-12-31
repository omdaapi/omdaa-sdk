# Omdaa Mail — REST route coverage matrix

Generated from [`rest-inventory.json`](rest-inventory.json) (**79** paths, 104 HTTP operations).

| Method | Endpoint | Purpose (OpenAPI) | Documented | Example | SDK 1.2.0 | Integration | Gap |
|--------|----------|-------------------|------------|---------|-----------|---------------|-----|
| GET | `/mail/aliases` | GET /mail/aliases | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/aliases` | POST /mail/aliases | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/aliases/{id}` | DELETE /mail/aliases/{id} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| PATCH | `/mail/aliases/{id}` | PATCH /mail/aliases/{id} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/attachments/stage` | POST /mail/attachments/stage | partial | examples/mail/stage-and-send.js | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/attachments/stage/{attachmentId}` | DELETE /mail/attachments/stage/{attachmentId} | partial | examples/mail/stage-and-send.js | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/attachments/stage/{attachmentId}` | GET /mail/attachments/stage/{attachmentId} | partial | examples/mail/stage-and-send.js | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/compose-limits` | GET /mail/compose-limits | partial | examples/mail/check-quota.mcp.js (MCP quota) | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/contacts` | GET /mail/contacts | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/contacts` | POST /mail/contacts | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/contacts/autocomplete` | GET /mail/contacts/autocomplete | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/contacts/export` | GET /mail/contacts/export | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/contacts/import` | POST /mail/contacts/import | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/contacts/{id}` | DELETE /mail/contacts/{id} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| PATCH | `/mail/contacts/{id}` | PATCH /mail/contacts/{id} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/contacts/{id}/avatar` | DELETE /mail/contacts/{id}/avatar | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/contacts/{id}/avatar` | POST /mail/contacts/{id}/avatar | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/draft` | POST /mail/draft | partial | — | yes | SDK | doc |
| POST | `/mail/drafts/autosave` | POST /mail/drafts/autosave | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/drafts/autosave/{clientDraftId}` | GET /mail/drafts/autosave/{clientDraftId} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/drive/items` | GET /mail/drive/items | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/export/messages` | POST /mail/export/messages | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/filters` | GET /mail/filters | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/filters` | POST /mail/filters | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/filters/reorder` | POST /mail/filters/reorder | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/filters/{id}` | DELETE /mail/filters/{id} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| PATCH | `/mail/filters/{id}` | PATCH /mail/filters/{id} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/folders` | GET /mail/folders | partial | — | yes | SDK | doc |
| POST | `/mail/folders/empty-trash` | POST /mail/folders/empty-trash | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/forwarding` | GET /mail/forwarding | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| PATCH | `/mail/forwarding` | PATCH /mail/forwarding | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/identity/cache/clear` | POST /mail/identity/cache/clear | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/identity/google/callback` | GET /mail/identity/google/callback | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/identity/google/connect` | GET /mail/identity/google/connect | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/identity/google/disconnect` | POST /mail/identity/google/disconnect | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/identity/google/status` | GET /mail/identity/google/status | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/identity/override` | POST /mail/identity/override | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/identity/override/{email}` | DELETE /mail/identity/override/{email} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/identity/prefs` | GET /mail/identity/prefs | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| PATCH | `/mail/identity/prefs` | PATCH /mail/identity/prefs | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/identity/public-avatars` | POST /mail/identity/public-avatars | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/identity/resolve` | POST /mail/identity/resolve | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/identity/sender-avatars/{ref}` | GET /mail/identity/sender-avatars/{ref} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/labels` | GET /mail/labels | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/labels` | POST /mail/labels | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/labels/{labelId}` | DELETE /mail/labels/{labelId} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| PATCH | `/mail/labels/{labelId}` | PATCH /mail/labels/{labelId} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/link-check` | GET /mail/link-check | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/messages` | GET /mail/messages | partial | examples/mail/list-inbox.js | yes | SDK | doc |
| POST | `/mail/messages/bulk` | POST /mail/messages/bulk | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/messages/import` | POST /mail/messages/import | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/messages/labels` | POST /mail/messages/labels | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/messages/{uid}` | DELETE /mail/messages/{uid} | partial | — | yes | SDK | doc |
| GET | `/mail/messages/{uid}` | GET /mail/messages/{uid} | partial | — | yes | SDK | doc |
| GET | `/mail/messages/{uid}/attachment/{index}` | GET /mail/messages/{uid}/attachment/{index} | partial | — | yes (getAttachment) | SDK | doc |
| POST | `/mail/messages/{uid}/attachment/{index}/save-to-drive` | POST /mail/messages/{uid}/attachment/{index}/save-to-drive | partial | — | yes (getAttachment) | SDK | doc |
| GET | `/mail/messages/{uid}/export` | GET /mail/messages/{uid}/export | partial | — | partial | REST or MCP | doc/SDK |
| PATCH | `/mail/messages/{uid}/move` | PATCH /mail/messages/{uid}/move | partial | — | yes | SDK | doc |
| GET | `/mail/messages/{uid}/raw` | GET /mail/messages/{uid}/raw | partial | — | partial | REST or MCP | doc/SDK |
| PATCH | `/mail/messages/{uid}/seen` | PATCH /mail/messages/{uid}/seen | partial | — | yes | SDK | doc |
| POST | `/mail/messages/{uid}/snooze` | POST /mail/messages/{uid}/snooze | partial | — | partial | REST or MCP | doc/SDK |
| PATCH | `/mail/messages/{uid}/starred` | PATCH /mail/messages/{uid}/starred | partial | — | yes | SDK | doc |
| POST | `/mail/messages/{uid}/unsubscribe` | POST /mail/messages/{uid}/unsubscribe | partial | — | partial | REST or MCP | doc/SDK |
| GET | `/mail/outbound` | GET /mail/outbound | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/outbound/{jobId}` | DELETE /mail/outbound/{jobId} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/outbound/{jobId}` | GET /mail/outbound/{jobId} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/push-watch` | POST /mail/push-watch | partial | — | yes | SDK | doc |
| POST | `/mail/push/stop-device` | POST /mail/push/stop-device | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/saved-searches` | GET /mail/saved-searches | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/saved-searches` | POST /mail/saved-searches | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/saved-searches/{id}` | DELETE /mail/saved-searches/{id} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| PATCH | `/mail/saved-searches/{id}` | PATCH /mail/saved-searches/{id} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/security` | GET /mail/security | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/security/revoke` | POST /mail/security/revoke | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/send` | Send an email via Omdaa Mail | yes | examples/mail/send-text.js | yes | SDK | — |
| GET | `/mail/send-quota` | GET /mail/send-quota | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/settings/remote-images` | DELETE /mail/settings/remote-images | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/settings/remote-images` | GET /mail/settings/remote-images | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/settings/remote-images` | POST /mail/settings/remote-images | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/sieve/capabilities` | GET /mail/sieve/capabilities | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/sieve/scripts` | GET /mail/sieve/scripts | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/signatures` | GET /mail/signatures | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/signatures` | POST /mail/signatures | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/signatures/{id}` | DELETE /mail/signatures/{id} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| PATCH | `/mail/signatures/{id}` | PATCH /mail/signatures/{id} | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/storage` | GET /mail/storage | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/storage/largest` | GET /mail/storage/largest | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| DELETE | `/mail/threads/{threadId}/mute` | DELETE /mail/threads/{threadId}/mute | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| POST | `/mail/threads/{threadId}/mute` | POST /mail/threads/{threadId}/mute | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mail/vacation` | GET /mail/vacation | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| PATCH | `/mail/vacation` | PATCH /mail/vacation | partial | — | no — use REST or MCP | REST or MCP | doc/SDK |
| GET | `/mailboxes/` | GET /mailboxes/ | partial | — | yes (mailboxes resource) | SDK | doc |
| POST | `/mailboxes/` | Create a new Omdaa Mail or workspace mailbox | partial | — | yes (mailboxes resource) | SDK | doc |
| GET | `/mailboxes/check-availability` | GET /mailboxes/check-availability | partial | — | yes | SDK | doc |
| DELETE | `/mailboxes/{id}` | DELETE /mailboxes/{id} | partial | — | yes (mailboxes resource) | SDK | doc |
| PATCH | `/mailboxes/{id}` | PATCH /mailboxes/{id} | partial | — | yes (mailboxes resource) | SDK | doc |
| POST | `/mailboxes/{id}/app-password` | POST /mailboxes/{id}/app-password | partial | — | yes (mailboxes resource) | SDK | doc |
| DELETE | `/mailboxes/{id}/app-password/{pwId}` | DELETE /mailboxes/{id}/app-password/{pwId} | partial | — | yes (mailboxes resource) | SDK | doc |
| DELETE | `/mailboxes/{id}/avatar` | DELETE /mailboxes/{id}/avatar | partial | — | yes (mailboxes resource) | SDK | doc |
| GET | `/mailboxes/{id}/avatar` | GET /mailboxes/{id}/avatar | partial | — | yes (mailboxes resource) | SDK | doc |
| POST | `/mailboxes/{id}/avatar/upload` | POST /mailboxes/{id}/avatar/upload | partial | — | yes (mailboxes resource) | SDK | doc |
| GET | `/mailboxes/{id}/credentials` | GET /mailboxes/{id}/credentials | partial | — | yes (mailboxes resource) | SDK | doc |
| PATCH | `/mailboxes/{id}/password` | PATCH /mailboxes/{id}/password | partial | — | yes (mailboxes resource) | SDK | doc |
| POST | `/mailboxes/{id}/retry-provisioning` | POST /mailboxes/{id}/retry-provisioning | partial | — | yes (mailboxes resource) | SDK | doc |

_Regenerate: `node scripts/generate-mail-rest-coverage.mjs`_
