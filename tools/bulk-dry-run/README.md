# Bulk campaign dry-run (`@oomdaa/bulk-dry-run`)

**Does not send messages.** Parses CSV, estimates duration at `--delay-ms`, previews text, optionally samples `check_whatsapp_number` via API.

npm: https://www.npmjs.com/package/@oomdaa/bulk-dry-run

```bash
npx @oomdaa/bulk-dry-run --csv phones.csv --message "Hi {{name}}" --vars name=Team --delay-ms 1500
OMDAA_API_KEY=omdaa_xxx npx @oomdaa/bulk-dry-run --csv phones.csv --message "Test" --sample-check 3
```