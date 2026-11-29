# Bulk campaign dry-run (`@oomdaa/bulk-dry-run`)

```bash
npx @oomdaa/bulk-dry-run --csv phones.csv --message "Hi {{name}}" --vars name=Team --delay-ms 1500
OMDAA_API_KEY=omdaa_xxx npx @oomdaa/bulk-dry-run --csv phones.csv --message "Test" --sample-check 3
```