# MCP catalog snapshots

Committed **read-only** snapshots of production MCP used to generate [`../MCP-TOOLS.md`](../MCP-TOOLS.md) and validate manifests.

| File | Contents |
|------|----------|
| `catalog.info.json` | `GET /api/v1/mcp/info` (`version`, tool names, prompts, resources, protocol) |
| `catalog.tools.json` | `tools/list` — full **138** tools with `description` + `inputSchema` |

## Regenerate (documentation maintainers)

```bash
node scripts/fetch-mcp-catalog.mjs      # read-only fetch from omdaa.com
node scripts/generate-mcp-tools-doc.mjs
node scripts/update-lhm-manifest.mjs
node scripts/validate-mcp-catalog.mjs     # compares snapshots vs live API
```

Set `SKIP_MCP_LIVE=1` on `validate-mcp-catalog.mjs` for offline CI (internal consistency only).

**Arabic:** [README.ar.md](README.ar.md)