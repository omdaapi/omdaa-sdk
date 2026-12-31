# Omdaa Mail — errors

Omdaa APIs generally respond with JSON:

```json
{
  "success": false,
  "message": "Human-readable message",
  "error": { "code": "...", "details": {} }
}
```

## HTTP status codes

| Code | Meaning |
|------|---------|
| `401` | Missing/invalid `Authorization` |
| `403` | Key lacks scope for mail operation |
| `404` | Mailbox or message UID not found |
| `422` | Validation (bad recipient, attachment ID) |
| `429` | Rate limit / send quota |

## SDK

Node SDK throws `OmdaaError` with `status` and `message` — see [`../../examples/mail/send-text.js`](../../examples/mail/send-text.js).

## Troubleshooting

- Verify `mailboxId` belongs to the authenticated account.
- Call `mail_get_send_quota` before large sends.
- For attachment errors, confirm staging IDs were not discarded.