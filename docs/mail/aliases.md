# Omdaa Mail — aliases & forwarding

## MCP tools

| Tool | Action |
|------|--------|
| `mail_list_aliases` | List aliases |
| `mail_create_alias` | Create |
| `mail_patch_alias` | Update |
| `mail_delete_alias` | Delete |
| `mail_get_forwarding` | Read forwarding rules |
| `mail_update_forwarding` | Update forwarding |

Input/output schemas are in [`../mcp/catalog.tools.json`](../mcp/catalog.tools.json).

## REST

See [`rest-inventory.json`](rest-inventory.json):

- `/mail/aliases`, `/mail/aliases/{id}`
- Forwarding endpoints referenced by MCP tool names above

Official SDKs **1.2.0** do not yet wrap aliases — use MCP or REST until SDK helpers are added.