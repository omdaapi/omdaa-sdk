# Omdaa Developer Tools

Open-source utilities for **MCP publishers**, **LobeHub listings**, and **WhatsApp API** developers.

| Tool | Package | Purpose |
|------|---------|---------|
| [MCP Doctor](./mcp-doctor/) | `@oomdaa/mcp-doctor` | Audit Streamable HTTP MCP servers (discovery, tools, prompts, resources) |
| [LobeHub Listing Kit](./lobehub-listing-kit/) | `@omdaa/lobehub-listing-kit` | Check README badge, `lhm.plugin.json`, and MCP readiness before publish |
| [HTTP MCP Starter](./http-mcp-starter/) | `@omdaa/http-mcp-starter` | Minimal reference MCP server (public discovery + protected `tools/call`) |
| [WhatsApp Dev CLI](./whatsapp-dev-cli/) | `@oomdaa/whatsapp-dev-cli` | Health, MCP info, and number checks against `omdaa.com` |
| [Bulk dry-run](./bulk-dry-run/) | `@oomdaa/bulk-dry-run` | CSV recipients → timing estimate, preview, optional WA checks |
| [Template linter](./template-linter/) | `@oomdaa/template-linter` | Buttons, lists, `{{vars}}`, length limits |
| [API key auditor](./api-key-auditor/) | `@oomdaa/api-key-auditor` | MCP probe matrix for API key scopes |
| [Geo link CLI](./geo-link-cli/) | `@oomdaa/geo-link-cli` | List / create / delete geo links |
| [Mail dev CLI](./mail-dev-cli/) | `@oomdaa/mail-dev-cli` | IMAP/SMTP checks for **mail.omdaa.com** (Contabo) |

## Quick start

```bash
cd tools/mcp-doctor && npm install && npm test && npm run build
npx @oomdaa/mcp-doctor audit https://omdaa.com/api/v1/mcp

cd ../lobehub-listing-kit && npm install && npm test
npx omdaa-lobehub-kit check --dir /path/to/repo --url https://omdaa.com/api/v1/mcp

cd ../http-mcp-starter && npm install && npm test
npm start

cd ../whatsapp-dev-cli && npm install && npm test
npx @oomdaa/whatsapp-dev-cli health
```

## Test all tools

```bash
bash tools/run-all-tests.sh
```

Built by [Omdaa](https://omdaa.com) · MCP: [lobehub.com/mcp/omdaapi-omdaa-sdk](https://lobehub.com/mcp/omdaapi-omdaa-sdk)