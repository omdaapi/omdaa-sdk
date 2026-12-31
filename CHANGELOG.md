# Changelog

All notable changes to this project and its packages will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.5.0] - 2026-12-31 — MCP catalog sync & Omdaa Mail docs (repository)

### Added
- **MCP snapshots** in `docs/mcp/` and generated [`docs/MCP-TOOLS.md`](docs/MCP-TOOLS.md) for **138 tools** (production MCP **2.5.0**).
- **Omdaa Mail** documentation tree [`docs/mail/`](docs/mail/) (EN + AR) with REST inventory (`rest-inventory.json`, 79 paths).
- **Mail examples** under [`examples/mail/`](examples/mail/) (Node, Python, PHP, Go, Laravel snippet, MCP quota).
- Maintainer scripts: `scripts/fetch-mcp-catalog.mjs`, `generate-mcp-tools-doc.mjs`, `validate-mcp-catalog.mjs`, `generate-mail-inventory.mjs`, `update-lhm-manifest.mjs`.
- Developer guides: [`docs/developer/`](docs/developer/), service map [`docs/services/SERVICE_COVERAGE.md`](docs/services/SERVICE_COVERAGE.md).

### Changed
- Cursor plugin, marketplace metadata, `lhm.plugin.json`, README, DEVELOPERS aligned to **MCP 2.5.0** / **138 tools**.
- CI: documentation & MCP catalog validation workflow.

## [2.4.0] - 2026-11-29 — MCP prompts + resources

### Added
- **MCP v2.4.0:** `prompts/list` · `prompts/get` (4 workflows) and `resources/list` · `resources/read` (4 docs URIs)
- Public discovery without API key for `initialize` / `tools/list` / `prompts/*` / `resources/*` (LobeHub validation)
- LobeHub ownership claim badge in README (EN/AR): [lobehub.com/mcp/omdaapi-omdaa-sdk](https://lobehub.com/mcp/omdaapi-omdaa-sdk)

### Changed
- Cursor plugin manifests bumped to **2.4.0**

## [1.2.0] - 2026-11-03 — SDK packages

### Added
- **npm:** `@omdaafreeapi/omdaa-api-client@1.2.0` submitted (staged publish — promote from npm Staged Packages UI)
- **JS / PHP / Python:** `mailboxes` + `mail` resources for Omdaa Mail (`/mailboxes`, `/mail`)
- **Bulk:** `createCampaign` / `create_campaign` aliases aligned with MCP naming
- **Python groups:** send/participants/invite helpers aligned with REST groups API
- **PHP Client:** `patch()` support

### Changed
- Package versions bumped to **1.2.0** (`omdaa-api-client` npm/PyPI, `omdaa/omdaa-php`)

## [2.3.0] - 2026-11-03

### Added
- **Cursor MCP v2.3.0 — 109 tools** aligned with production (`mcp: 2.3.0`):
  - Sessions (17): restart, presence, proxy, cache clear, QR limit reset, diagnostics, …
  - Messaging / inbox / AI (34): schedule, templates, labels, archive/pin/block, `summarize_chat`, `suggest_reply`, interactive templates, …
  - Media / buttons / status / polls
  - Groups (7) · Bulk campaigns (4) · Webhooks (+ `replay_webhook_delivery`)
  - **Omdaa Mail (13)** mailbox lifecycle + send/list/read
  - Integrations · Geo · Account · API keys (JWT for mutations)
- Full machine-readable catalog: [`docs/MCP-TOOLS.md`](docs/MCP-TOOLS.md)

### Changed
- Cursor plugin / marketplace manifests bumped to **2.3.0**
- README · DEVELOPERS (EN/AR) · plugin rule & skill updated for the 109-tool surface
- Documents prior interim **v2.1 / 56 tools** (Mail) as superseded by v2.3

## [2.0.0] - 2026-07-11

### Added
- **Cursor MCP v2.0.0 — full account control (43 tools):**
  - Sessions: `delete_session`, `logout_session`, `pause_session`, `regenerate_qr`
  - Inbox: `list_chats`, `get_messages`, `search_messages`, `list_contacts`
  - Webhooks: `set_webhook`, `test_webhook`, `remove_webhook`, `list_webhook_events`, `get_webhook_stats`
  - Account: `get_profile`, `update_profile`, `get_account_stats`, `get_mcp_usage`
  - Integrations: Omdaa AI / n8n / Free API / Geo Links tools
  - API keys: `list_api_keys`; `create_api_key` / `revoke_api_key` / `rotate_api_key` (JWT only)
- Destructive tools require `confirm: true`
- QR image responses use `Cross-Origin-Resource-Policy: cross-origin` for chat embedding

### Changed
- Cursor plugin bumped to **2.0.0** — README, skill, rules, marketplace manifest
- MCP health payload reports `mcp: 2.0.0` and tool count

## [1.2.0] - 2026-07-08

### Added
- **Cursor MCP v1.2.0:** `create_session`, `get_qr`, `send_media`, `send_buttons` tools.
- Secure `Authorization: Bearer` header auth (deprecated `?key=` in URL).
- Live MCP usage tracking API (`GET /api/v1/mcp/stats`) and dashboard widget.
- Streamable HTTP SSE transport for stable Cursor connections.

### Changed
- Cursor plugin bumped to **1.2.0** — README, skill, rules, marketplace manifest.
- SDK README / DEVELOPERS docs updated for Bearer auth and 10 MCP tools.

## [1.1.1] - 2026-07-07
- Cursor plugin Open Plugins layout: `.mcp.json`, `.plugin/plugin.json`, `send-whatsapp` skill, marketplace logo assets.
- README / DEVELOPERS / QUICKSTART updated with Directory + Marketplace install links.
- Registry status badges in README.md / README.ar.md (npm, PyPI, Packagist, Go, n8n).
- Publish scripts: `publish-python-pypi.sh`, `push-omdaa-php-github.sh`, `push-omdaa-laravel-github.sh`, `submit-packagist.sh`, `tag-go-module.sh`.

### Changed
- **Go module path** → `github.com/omdaapi/omdaa-sdk/packages/omdaa-go` (tag `packages/omdaa-go/v1.1.1`).
- **Laravel composer.json** — Packagist-ready (`omdaa/omdaa-php ^1.1`, version 1.1.1).
- **PHP composer.json** — metadata for Packagist mirror repo.

- **DEVELOPERS.ar.md** — Arabic developer reference.
- **docs/QUICKSTART-EN.md** — English quick-start guide.
- GitHub Actions CI (test-js, test-php, test-python, test-go, examples smoke).
- Vitest coverage for omdaa-js; `npm run test:coverage`.
- Dependabot for npm, Composer, and pip.
- NOTICE file (Apache 2.0).
- .nvmrc for Node version consistency.

### Changed
- **README.md / README.ar.md** — full ecosystem docs (SDK, MCP, n8n, integrations, Free Forever).
- **DEVELOPERS.md** — MCP, n8n repo links, platform table.
- GitHub About metadata — MCP and n8n keywords.
- License: MIT → Apache-2.0 (all packages).
- Root package.json: added `license` field.

### External
- New repo: [n8n-nodes-whatsapp-omdaa](https://github.com/omdaapi/n8n-nodes-whatsapp-omdaa) — official n8n community node.

---

## [1.1.1] - 2026-02-14

### Added
- Arabic documentation: README.ar.md, docs/QUICKSTART-AR.md.
- .github/DESCRIPTION.txt, DESCRIPTION-AR.txt, TOPICS.txt for repo SEO.
- Makefile: test, test-js, test-php, test-python, build, install.
- examples/: send-message.js, send-message.php, send-message.py (runnable from repo root).
- Root package.json for monorepo scripts and example:node.
- Extra JS tests: non-JSON response, network error, OK response with non-JSON body.
- Python package version aligned to 1.1.1.

### Changed
- README: full English; links to Arabic docs; Documentation table; stronger SEO.
- DEVELOPERS.md: full English.
- Examples and Makefile messages in English.
- Copyright: Omdaa (https://omdaa.com).

### Fixed
- Composer: run tests with COMPOSER_ALLOW_SUPERUSER=1 in Makefile to avoid root warning when using `make test`.

---

## [1.0.0] and earlier

- Initial SDK releases for Node.js, PHP, Python, Go, and Laravel.
- Official Omdaa WhatsApp Business API client libraries.

[Unreleased]: https://github.com/omdaapi/omdaa-sdk/compare/main...HEAD
[1.1.1]: https://github.com/omdaapi/omdaa-sdk/compare/v1.0.0...v1.1.1
