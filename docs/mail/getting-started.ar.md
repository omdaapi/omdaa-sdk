# Omdaa Mail — البدء السريع

## 1. حساب وصندوق بريد

1. سجّل من [لوحة التحكم](https://omdaa.com/dashboard).
2. أنشئ صندوق **Omdaa Mail** (`@omdaa.com` أو `@omdaa.net`).
3. أنشئ **مفتاح API** بالصلاحيات المناسبة للبريد (ولوحة MCP إن لزم).

عنوان API:

```text
https://omdaa.com/api/v1
```

## 2. مسارات التكامل

| الهدف | ابدأ من |
|------|---------|
| Cursor / وكلاء | [إعداد MCP](../developer/mcp-setup.ar.md) |
| تطبيق Backend | REST + [حزم SDK](../../README.ar.md) |
| Outlook / iPhone | بيانات IMAP/SMTP من اللوحة أو أداة `get_mailbox_credentials` |

## 3. أول إرسال REST

```bash
export OMDAA_API_KEY=omdaa_xxx
curl -sS -X POST 'https://omdaa.com/api/v1/mail/send' \
  -H "Authorization: Bearer $OMDAA_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"mailboxId":"ID","to":["user@example.com"],"subject":"مرحباً","text":"نص الرسالة"}'
```

## 4. أول إرسال عبر MCP

استخدم `tools/call` مع الأداة `send_mail` — التفاصيل في [sending.ar.md](sending.ar.md).

## 5. أمثلة SDK

```bash
make install
export OMDAA_API_KEY=omdaa_xxx
node examples/mail/send-text.js
```

**English:** [getting-started.md](getting-started.md)