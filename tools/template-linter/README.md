# Template linter (`@oomdaa/template-linter`)

Lint WhatsApp-style message JSON (text, buttons, list) before sending or bulk campaigns.

npm: https://www.npmjs.com/package/@oomdaa/template-linter

```bash
npx @oomdaa/template-linter message.json
npx @oomdaa/template-linter message.json --vars customer_name,order_id
echo '{"type":"text","body":"Hi {{name}}"}' | npx @oomdaa/template-linter --stdin --vars name
```

**Example JSON (`type: text | buttons | list`):** see tests in `src/lint.test.ts`.

Exit code `0` = no errors (warnings allowed), `1` = errors found.