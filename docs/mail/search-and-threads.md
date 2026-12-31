# Omdaa Mail — search & threading

## Search

Platform mail APIs in [`rest-inventory.json`](rest-inventory.json) include search-oriented routes (e.g. message list filters, export). Full-text search behavior is defined by the live OpenAPI schemas on [omdaa.net/api/openapi-inventory.json](https://omdaa.net/api/openapi-inventory.json).

MCP `list_mail_messages` accepts filter arguments — see `inputSchema` in the committed MCP catalog.

## Threading

Reply/forward flows:

- REST: `mail_reply_message` / `mail_forward_message` MCP tools map to reply/forward semantics with UID + mailbox context.
- Use `In-Reply-To` / threading headers only if exposed in the send schema for your API version.

If a capability is not listed in `rest-inventory.json` or MCP `tools/list`, treat it as **not documented** for this repository until inventories are refreshed.