# Maintainer scripts (read-only production fetch)

| Script | Purpose |
|--------|---------|
| `fetch-mcp-catalog.mjs` | Download `mcp/info` + `tools/list` → `docs/mcp/` |
| `generate-mcp-tools-doc.mjs` | Build `docs/MCP-TOOLS.md` |
| `validate-mcp-catalog.mjs` | Compare snapshots vs live (`SKIP_MCP_LIVE=1` for offline) |
| `generate-mail-inventory.mjs` | Extract `/mail` + `/mailboxes` paths from OpenAPI inventory |
| `update-lhm-manifest.mjs` | Sync `lhm.plugin.json` tools/version |

```bash
make sync-mcp-catalog
make validate-mcp
```

Publish npm tools still lives in **omdaa-main** (`scripts/publish-tools-npm.sh`), not this repo.