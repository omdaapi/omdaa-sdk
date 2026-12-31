# Omdaa platform — service coverage (documentation map)

This table maps **public platform areas** (from [OpenAPI inventory](https://omdaa.net/api/openapi-inventory.json), **~785 paths**) to what **this GitHub repository** documents and ships. It does **not** claim every route has an SDK wrapper.

| Service area | Production / docs status | REST (inventory) | MCP 2.5.0 | SDK in repo | Tests in repo |
|--------------|-------------------------|------------------|-----------|-------------|---------------|
| **WhatsApp sessions** | Available | Sessions\* | ✅ tools | ✅ all SDKs | ✅ unit |
| **Messages & media** | Available | Messages\* | ✅ | ✅ | ✅ |
| **Groups, contacts, chats** | Available | Groups, Contacts, Chats | ✅ | ✅ partial | ✅ |
| **Webhooks** | Available | Webhooks | ✅ | ✅ | ✅ |
| **Omdaa Mail** (`/mail`, `/mailboxes`) | Available | **79 paths** in [`../mail/rest-inventory.json`](../mail/rest-inventory.json) | **32 tools** | ✅ `mail`/`mailboxes` subset | examples smoke |
| **Email campaigns** (`/email/*`) | Platform API | Email\* tag | partial via integrations | `email` resource | limited |
| **MCP server** | Available | — | **138 tools** | plugin + tools/ | catalog validate |
| **Support tickets** | Available | Support\* | ✅ `support_*` | ✅ `support` resource | — |
| **Geo links** | Available | Geo\* | ✅ | CLI `@oomdaa/geo-link-cli` | ✅ tools |
| **AI / n8n bots** | Available | Integrations, Agents | ✅ | ✅ integrations in SDK | partial |
| **API keys / account** | Available | Api-keys, Users | ✅ | ✅ | partial |
| **Auth / OIDC** | Available | Auth, Oauth | via account tools | auth helpers | — |
| **Hosting (omdaa.site)** | Documented on omdaa.net | Sites\* (inventory) | — | — | — |
| **Drive / storage** | Preview / platform | Storage tag | — | — | — |
| **Omdaa Search, Console, Analytics** | Preview on omdaa.com | various | — | — | — |

\*Tag counts from OpenAPI inventory snapshot (Dec 2026); see omdaa.net for page-level docs.

## Recommended integration model

1. **SDK** — high-volume WhatsApp + core mail routes ([packages/](../../packages/)).
2. **REST** — full ~785 routes ([OpenAPI inventory](https://omdaa.net/api/openapi-inventory.json)).
3. **MCP** — agents / IDEs ([docs/MCP-TOOLS.md](../MCP-TOOLS.md), [omdaa.com/mcp](https://omdaa.com/mcp)).

**Arabic platform docs:** [omdaa.net](https://omdaa.net/) · **Mail deep dive:** [../mail/README.ar.md](../mail/README.ar.md).