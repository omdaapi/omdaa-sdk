# Omdaa Mail — المرفقات

## تدفق التجهيز (Staging)

1. `mail_stage_attachment` (MCP) أو `POST /mail/attachments/stage` (REST).
2. أرفق المعرفات في `send_mail`.
3. `mail_discard_staged_attachment` عند الإلغاء.

تحميل مرفق وارد: `GET /mail/messages/{uid}/attachment/{index}` — مدعوم في SDK Node عبر `getAttachment`.

مثال: [`../../examples/mail/stage-and-send.js`](../../examples/mail/stage-and-send.js).

**English:** [attachments.md](attachments.md)