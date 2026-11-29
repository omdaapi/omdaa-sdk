const DEFAULT_BASE = 'https://omdaa.com/api/v1';

export async function getHealth(baseUrl = DEFAULT_BASE) {
  const res = await fetch(`${baseUrl.replace(/\/$/, '')}/health`);
  if (!res.ok) throw new Error(`Health HTTP ${res.status}`);
  return res.json();
}

export async function getMcpInfo(baseUrl = DEFAULT_BASE) {
  const res = await fetch(`${baseUrl.replace(/\/$/, '')}/mcp/info`);
  if (!res.ok) throw new Error(`MCP info HTTP ${res.status}`);
  const body = (await res.json()) as { data?: Record<string, unknown> };
  return body.data || body;
}

export async function checkWhatsAppNumber(
  apiKey: string,
  phone: string,
  sessionId = 'default',
  baseUrl = DEFAULT_BASE,
) {
  const res = await fetch(`${baseUrl.replace(/\/$/, '')}/mcp`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: {
        name: 'check_whatsapp_number',
        arguments: { sessionId, phone },
      },
    }),
  });
  const text = await res.text();
  return { status: res.status, body: JSON.parse(text) as unknown };
}