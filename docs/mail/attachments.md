# Omdaa Mail — attachments

Large files should use the **staging** flow so send requests reference stable IDs.

## MCP (recommended for agents)

| Tool | Step |
|------|------|
| `mail_stage_attachment` | Upload / register attachment; returns an ID |
| `mail_get_staged_attachment` | Inspect staged file metadata |
| `mail_discard_staged_attachment` | Remove staged file |
| `send_mail` / `mail_send_message` | Pass staged IDs in `attachments` per inputSchema |

## REST (from inventory)

Paths in [`rest-inventory.json`](rest-inventory.json):

- `POST /mail/attachments/stage`
- `GET|DELETE /mail/attachments/stage/{attachmentId}`

Message-level download (when reading mail):

- `GET /mail/messages/{uid}/attachment/{index}` — supported in **Node SDK** via `client.mail.getAttachment(uid, index, params)`.

## Workflow example

1. Stage file → receive `attachmentId`.
2. Send message with `attachments: [{ "id": "attachmentId" }]` (shape per API schema).
3. On failure, discard staged files to avoid quota leaks.

See [`../../examples/mail/stage-and-send.js`](../../examples/mail/stage-and-send.js) for a skeleton (requires real mailbox + file).