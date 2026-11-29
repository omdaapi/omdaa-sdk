# HTTP MCP Starter

Minimal **Streamable HTTP** MCP server matching the [Omdaa production pattern](https://omdaa.com/api/v1/mcp):

- Public: `initialize`, `tools/list`, `prompts/list`, `resources/list`
- Protected: `tools/call` with `Authorization: Bearer`

```bash
npm install && npm run build && npm start
# POST http://127.0.0.1:8787/mcp
# DEMO_API_KEY=demo-secret-key (override via env)
```

Audit with [MCP Doctor](../mcp-doctor/):

```bash
npx @oomdaa/mcp-doctor audit http://127.0.0.1:8787/mcp --api-key demo-secret-key
```