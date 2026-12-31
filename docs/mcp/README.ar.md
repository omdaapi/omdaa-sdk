# لقطات كتالوج MCP

لقطات **للقراءة فقط** من إنتاج MCP مُلتزمة في المستودع لتوليد [`../MCP-TOOLS.md`](../MCP-TOOLS.md) والتحقق من المانيفستات.

| الملف | المحتوى |
|------|---------|
| `catalog.info.json` | `GET /api/v1/mcp/info` (الإصدار، أسماء الأدوات، prompts، resources، البروتوكول) |
| `catalog.tools.json` | `tools/list` — **138** أداة مع `description` و `inputSchema` |

## إعادة التوليد (Maintainers)

```bash
node scripts/fetch-mcp-catalog.mjs
node scripts/generate-mcp-tools-doc.mjs
node scripts/update-lhm-manifest.mjs
node scripts/validate-mcp-catalog.mjs
```

**English:** [README.md](README.md)