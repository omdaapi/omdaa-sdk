# Omdaa Developer Tools

Open-source utilities for **MCP publishers**, **LobeHub listings**, **WhatsApp API**, **campaigns**, and **Omdaa Mail**.

**npm org (production):** [`@oomdaa`](https://www.npmjs.com/org/oomdaa) — use `npx @oomdaa/<package>` (no `npm install -g` required).

| Tool | npm | Purpose |
|------|-----|---------|
| [MCP Doctor](./mcp-doctor/) | [`@oomdaa/mcp-doctor`](https://www.npmjs.com/package/@oomdaa/mcp-doctor) | Audit Streamable HTTP MCP (tools, prompts, resources) |
| [WhatsApp Dev CLI](./whatsapp-dev-cli/) | [`@oomdaa/whatsapp-dev-cli`](https://www.npmjs.com/package/@oomdaa/whatsapp-dev-cli) | Health, MCP info, number check |
| [Bulk dry-run](./bulk-dry-run/) | [`@oomdaa/bulk-dry-run`](https://www.npmjs.com/package/@oomdaa/bulk-dry-run) | CSV → timing estimate, preview, optional WA checks (no send) |
| [Template linter](./template-linter/) | [`@oomdaa/template-linter`](https://www.npmjs.com/package/@oomdaa/template-linter) | Buttons, lists, `{{vars}}`, length limits |
| [API key auditor](./api-key-auditor/) | [`@oomdaa/api-key-auditor`](https://www.npmjs.com/package/@oomdaa/api-key-auditor) | MCP permission probe matrix |
| [Geo link CLI](./geo-link-cli/) | [`@oomdaa/geo-link-cli`](https://www.npmjs.com/package/@oomdaa/geo-link-cli) | List / create / delete geo links via MCP |
| [Mail dev CLI](./mail-dev-cli/) | [`@oomdaa/mail-dev-cli`](https://www.npmjs.com/package/@oomdaa/mail-dev-cli) | IMAP/SMTP reachability — **mail.omdaa.com** (Contabo) |
| [LobeHub Listing Kit](./lobehub-listing-kit/) | [`@oomdaa/lobehub-listing-kit`](https://www.npmjs.com/package/@oomdaa/lobehub-listing-kit) | README badge, `lhm.plugin.json`, MCP check |
| [HTTP MCP Starter](./http-mcp-starter/) | [`@oomdaa/http-mcp-starter`](https://www.npmjs.com/package/@oomdaa/http-mcp-starter) | Reference MCP server (local `PORT` / `DEMO_API_KEY`) |

**Library (not a standalone CLI):** [`mcp-audit-core`](./mcp-audit-core/) → [`@oomdaa/mcp-audit-core`](https://www.npmjs.com/package/@oomdaa/mcp-audit-core) (used by MCP Doctor & LobeHub kit).

Shared sources: [`lib/`](./lib/) (`mcp.ts`, CSV parsers, template lint rules).

## npx quick reference

```bash
npx @oomdaa/mcp-doctor audit https://omdaa.com/api/v1/mcp

npx @oomdaa/whatsapp-dev-cli health
npx @oomdaa/whatsapp-dev-cli mcp-info
OMDAA_API_KEY=omdaa_xxx npx @oomdaa/whatsapp-dev-cli check-number 966512345678

npx @oomdaa/bulk-dry-run --csv phones.csv --message "Hi {{name}}" --vars name=Team --delay-ms 1500
OMDAA_API_KEY=omdaa_xxx npx @oomdaa/bulk-dry-run --csv phones.csv --message "Test" --sample-check 3

npx @oomdaa/template-linter template.json --vars name,order_id

OMDAA_API_KEY=omdaa_xxx npx @oomdaa/api-key-auditor
OMDAA_API_KEY=omdaa_xxx npx @oomdaa/api-key-auditor --json

OMDAA_API_KEY=omdaa_xxx npx @oomdaa/geo-link-cli list
OMDAA_API_KEY=omdaa_xxx npx @oomdaa/geo-link-cli create --title "Campaign" --url https://omdaa.com

npx @oomdaa/mail-dev-cli discover
npx @oomdaa/mail-dev-cli test-reachability
OMDAA_MAIL_USER=you@omdaa.com OMDAA_MAIL_PASS=*** npx @oomdaa/mail-dev-cli test-imap

npx @oomdaa/lobehub-listing-kit check --dir . --url https://omdaa.com/api/v1/mcp

npx @oomdaa/http-mcp-starter
# then: npx @oomdaa/mcp-doctor audit http://127.0.0.1:8787/mcp --api-key demo-secret-key
```

## Develop from source

```bash
bash tools/run-all-tests.sh
# or from omdaa-sdk root:
make test-tools
```

Per package: `cd tools/<name> && npm install --legacy-peer-deps && npm test && npm run build`

## Publish (maintainers)

From **omdaa-main** repo root (requires `NPM_TOKEN` with publish on org `oomdaa`):

```bash
bash scripts/publish-tools-npm.sh new    # bulk, template, auditor, geo, mail
bash scripts/publish-tools-npm.sh extra  # lobehub-listing-kit, http-mcp-starter
bash scripts/publish-tools-npm.sh all    # every @oomdaa tool
```

Defaults: `NPM_PUBLISH_MODE=scoped`, `NPM_PUBLISH_SCOPE=oomdaa`.

---

Built by [Omdaa](https://omdaa.com) · MCP: [LobeHub listing](https://lobehub.com/mcp/omdaapi-omdaa-sdk)