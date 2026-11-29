# MCP Doctor (`@omdaa/mcp-doctor`)

Audit any **Streamable HTTP** MCP endpoint before LobeHub publish.

```bash
npm install -g @omdaa/mcp-doctor   # when published
npx omdaa-mcp-doctor audit https://omdaa.com/api/v1/mcp
npx omdaa-mcp-doctor audit https://omdaa.com/api/v1/mcp --api-key "$OMDAA_API_KEY" --json
```

Checks: `initialize`, `tools/list`, `prompts/list`, `resources/list`, public discovery, auth on `tools/call`.