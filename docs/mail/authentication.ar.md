# Omdaa Mail — المصادقة

## الترويسة

```http
Authorization: Bearer <API_KEY أو JWT>
Content-Type: application/json
```

لا تستخدم `?key=` في الرابط — **مهمل**.

## مفتاح API مقابل JWT

| الاعتماد | الاستخدام |
|----------|-----------|
| **مفتاح API** | أتمتة الخوادم، MCP، معظم عمليات البريد |
| **JWT** | إدارة مفاتيح API، بعض عمليات الصندوق من اللوحة |

أدوات `create_api_key` و `revoke_api_key` و `rotate_api_key` تتطلب **JWT**.

## صلاحيات البريد

راجع مورد MCP: `omdaa://docs/api-key-scopes` ولوحة المفاتيح في [omdaa.com/dashboard/api-keys](https://omdaa.com/dashboard/api-keys).

## اكتشاف MCP بدون مفتاح

`GET /api/v1/mcp/info` و `tools/list` عامة للقراءة.

**English:** [authentication.md](authentication.md)