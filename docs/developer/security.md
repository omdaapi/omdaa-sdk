# Security best practices

- Never commit `OMDAA_API_KEY` or JWT tokens.
- Prefer `Authorization: Bearer` headers; do not use deprecated `?key=` URLs.
- Use scoped API keys when possible; full `*` only when needed for MCP session + mail automation.
- Rotate keys via dashboard; MCP `rotate_api_key` requires JWT.
- Destructive MCP tools need explicit `confirm: true`.
- Mail clients: use **app passwords** from mailbox settings, not master password in apps.