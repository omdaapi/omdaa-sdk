#!/usr/bin/env node
import { checkWhatsAppNumber, getHealth, getMcpInfo } from './api.js';

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const base = process.env.OMDAA_API_BASE || 'https://omdaa.com/api/v1';

  if (cmd === 'health') {
    const h = await getHealth(base);
    console.log(JSON.stringify(h, null, 2));
    return;
  }

  if (cmd === 'mcp-info') {
    const info = await getMcpInfo(base);
    console.log(JSON.stringify(info, null, 2));
    return;
  }

  if (cmd === 'check-number') {
    const apiKey = process.env.OMDAA_API_KEY || rest.find((a) => a.startsWith('omdaa_'));
    const phone = rest.find((a) => /^\d{10,15}$/.test(a));
    if (!apiKey || !phone) {
      console.error('Usage: OMDAA_API_KEY=omdaa_xxx omdaa-wa check-number 9665XXXXXXXX');
      process.exit(1);
    }
    const result = await checkWhatsAppNumber(apiKey, phone);
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  console.error(`Usage:
  omdaa-wa health
  omdaa-wa mcp-info
  OMDAA_API_KEY=... omdaa-wa check-number <digits>`);
  process.exit(1);
}

main().catch((e) => {
  console.error((e as Error).message);
  process.exit(2);
});