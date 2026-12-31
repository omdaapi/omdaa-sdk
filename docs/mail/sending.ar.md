# Omdaa Mail — الإرسال

## REST

`POST /api/v1/mail/send` — الإرسال الرئيسي من صندوقك. الحقول الشائعة: `mailboxId`, `to[]`, `cc[]`, `bcc[]`, `subject`, `text`, `html`, `attachments` (معرفات مرفقات مُجهَّزة).

مسارات ذات صلة: `POST /mail/draft`, الجدولة عبر REST أو أدوات MCP `mail_list_scheduled` و `mail_cancel_scheduled`.

## أدوات MCP

`send_mail`, `mail_send_message`, `mail_reply_message`, `mail_forward_message`, `mail_get_send_quota` — انظر المخططات في [`../mcp/catalog.tools.json`](../mcp/catalog.tools.json).

## SDK

```javascript
await client.mail.send({
  mailboxId: process.env.OMDAA_MAILBOX_ID,
  to: ['user@example.com'],
  subject: 'موضوع',
  text: 'نص',
  html: '<p>نص</p>',
});
```

أمثلة قابلة للتشغيل: [`../../examples/mail/`](../../examples/mail/).

**English:** [sending.md](sending.md)