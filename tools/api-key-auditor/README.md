# API key auditor (`@oomdaa/api-key-auditor`)

Runs safe MCP probes with your API key and prints a ✅/❌ matrix (permission vs endpoint).

npm: https://www.npmjs.com/package/@oomdaa/api-key-auditor

```bash
OMDAA_API_KEY=omdaa_xxx npx @oomdaa/api-key-auditor
OMDAA_API_KEY=omdaa_xxx npx @oomdaa/api-key-auditor --json
```

Optional: `OMDAA_API_BASE=https://omdaa.com/api/v1` (default).

Does **not** print or store your key.