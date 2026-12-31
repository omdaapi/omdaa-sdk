# MCP setup (Cursor & HTTP clients)

**Version:** MCP **2.5.0** · **138 tools** · Protocol **2025-06-18**  
**Endpoint:** `https://omdaa.com/api/v1/mcp`

## 1. API key

Create at [dashboard → API keys](https://omdaa.com/dashboard/api-keys). Export:

```bash
export OMDAA_API_KEY=omdaa_...
```

## 2. Cursor one-click

[omdaa.com/mcp](https://omdaa.com/mcp) · [Cursor Directory → omdaa-api](https://cursor.directory/plugins/omdaa-api)

## 3. Manual `mcp.json`

```json
{
  "mcpServers": {
    "omdaa": {
      "type": "http",
      "url": "https://omdaa.com/api/v1/mcp",
      "headers": {
        "Authorization": "Bearer ${env:OMDAA_API_KEY}"
      }
    }
  }
}
```

## 4. Verify

```bash
curl -sS https://omdaa.com/api/v1/mcp/info | head
node scripts/validate-mcp-catalog.mjs
```

Plugin source: [cursor-plugin/omdaa-whatsapp/](../../cursor-plugin/omdaa-whatsapp/).  
LobeHub manifest: [lhm.plugin.json](../../lhm.plugin.json).

**Arabic:** [mcp-setup.ar.md](mcp-setup.ar.md)