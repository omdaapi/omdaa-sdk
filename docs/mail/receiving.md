# Omdaa Mail — receiving & folders

## List folders

REST: `GET /mail/folders?mailboxId=…`  
MCP: `list_mail_folders`  
SDK: `client.mail.listFolders({ mailboxId })`

Standard folders (INBOX, Sent, Drafts, Trash, Spam) appear in API results when exposed by the server for that mailbox.

## List messages

REST: `GET /mail/messages` with `mailboxId`, folder, pagination params.  
MCP: `list_mail_messages`  
SDK: `client.mail.listMessages(params)`

## Read one message

REST: `GET /mail/messages/{uid}`  
MCP: `get_mail_message`  
SDK: `client.mail.getMessage(uid, { mailboxId, folder })`

## Mark read / star / move / delete

| Action | REST | SDK (Node/PHP) |
|--------|------|----------------|
| Read/unread | `PATCH …/seen` | `markSeen` |
| Starred | `PATCH …/starred` | `markStarred` |
| Move | `PATCH …/move` | `moveMessage` |
| Delete | `DELETE …` | `deleteMessage` |

MCP: `mark_mail_seen`, `delete_mail_message`.

Example: [`../../examples/mail/list-inbox.js`](../../examples/mail/list-inbox.js).