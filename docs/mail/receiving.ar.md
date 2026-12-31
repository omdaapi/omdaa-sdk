# Omdaa Mail — الاستلام والمجلدات

- المجلدات: `GET /mail/folders` · MCP `list_mail_folders`
- القائمة: `GET /mail/messages` · MCP `list_mail_messages`
- قراءة: `GET /mail/messages/{uid}` · MCP `get_mail_message`
- تعليم مقروء / حذف: `mark_mail_seen`, `delete_mail_message` أو REST المكافئ

مثال: [`../../examples/mail/list-inbox.js`](../../examples/mail/list-inbox.js).

**English:** [receiving.md](receiving.md)