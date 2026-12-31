# Omdaa Mail — mailboxes lifecycle

Base path: `/api/v1/mailboxes`

## Operations (REST inventory)

| Operation | Method / path |
|-----------|----------------|
| List | `GET /mailboxes` |
| Check address | `GET /mailboxes/check-availability` |
| Create | `POST /mailboxes` |
| Update settings | `PATCH /mailboxes/{id}` |
| Password | `PATCH /mailboxes/{id}/password` |
| Delete | `DELETE /mailboxes/{id}` |
| Credentials (IMAP/SMTP) | `GET /mailboxes/{id}/credentials` |
| App password | `POST /mailboxes/{id}/app-password` |

MCP mirrors: `list_mailboxes`, `create_mailbox`, `patch_mailbox`, `delete_mailbox`, `get_mailbox_credentials`, `update_mailbox_password`, `create_mailbox_app_password`, `delete_mailbox_app_password`, `retry_mailbox_provisioning`, `check_mailbox_availability`.

## SDK — `client.mailboxes`

Node / PHP / Python expose the same lifecycle subset documented in package README files. **JWT** may be required for some mutations — check live API responses.

Destructive MCP calls require `confirm: true`.

Example: [`../../examples/mail/list-mailboxes.js`](../../examples/mail/list-mailboxes.js).