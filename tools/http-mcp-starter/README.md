# HTTP MCP Starter

[`@oomdaa/http-mcp-starter`](https://www.npmjs.com/package/@oomdaa/http-mcp-starter)

Minimal **Streamable HTTP** MCP server matching the [Omdaa production pattern](https://omdaa.com/api/v1/mcp):

- Public: `initialize`, `tools/list`, `prompts/list`, `resources/list`
- Protected: `tools/call` with `Authorization: Bearer`

```bash
npx @oomdaa/http-mcp-starter
# listens on http://127.0.0.1:8787/mcp
# DEMO_API_KEY=demo-secret-key (override via env)
# PORT=8787
```

Audit with [MCP Doctor](../mcp-doctor/):

```bash
npx @oomdaa/mcp-doctor audit http://127.0.0.1:8787/mcp --api-key demo-secret-key
```