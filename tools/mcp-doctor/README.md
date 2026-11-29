# MCP Doctor (`@oomdaa/mcp-doctor`)

Audit any **Streamable HTTP** MCP endpoint before LobeHub publish.

```bash
npm install -g @oomdaa/mcp-doctor
npx @oomdaa/mcp-doctor audit https://omdaa.com/api/v1/mcp
npx @oomdaa/mcp-doctor audit https://omdaa.com/api/v1/mcp --api-key "$OMDAA_API_KEY" --json
```

Checks: `initialize`, `tools/list`, `prompts/list`, `resources/list`, public discovery, auth on `tools/call`.