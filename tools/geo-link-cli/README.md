# Geo link CLI (`@oomdaa/geo-link-cli`)

Manage Omdaa geo tracking links via MCP (`list_geo_links`, `create_geo_link`, `delete_geo_link`).

npm: https://www.npmjs.com/package/@oomdaa/geo-link-cli

```bash
OMDAA_API_KEY=omdaa_xxx npx @oomdaa/geo-link-cli list
OMDAA_API_KEY=omdaa_xxx npx @oomdaa/geo-link-cli list --limit 50

OMDAA_API_KEY=omdaa_xxx npx @oomdaa/geo-link-cli create \
  --title "Summer sale" --url https://omdaa.com --description "Optional"

OMDAA_API_KEY=omdaa_xxx npx @oomdaa/geo-link-cli delete --id LINK_ID --yes
```

Dashboard: [omdaa.com/dashboard/geo-links](https://omdaa.com/dashboard/geo-links)