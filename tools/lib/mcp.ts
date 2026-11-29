const DEFAULT_BASE = 'https://omdaa.com/api/v1';

export type McpCallResult = {
  status: number;
  ok: boolean;
  body: unknown;
  forbidden: boolean;
  errorMessage?: string;
};

export async function mcpCall(
  apiKey: string,
  toolName: string,
  args: Record<string, unknown> = {},
  baseUrl = DEFAULT_BASE,
): Promise<McpCallResult> {
  const res = await fetch(`${baseUrl.replace(/\/$/, '')}/mcp`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: Date.now(),
      method: 'tools/call',
      params: { name: toolName, arguments: args },
    }),
  });
  const text = await res.text();
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    body = { raw: text };
  }
  const err = body as { error?: { message?: string }; result?: unknown };
  const forbidden =
    res.status === 403 ||
    String(err.error?.message || '').toLowerCase().includes('permission');
  return {
    status: res.status,
    ok: res.ok && !err.error,
    body,
    forbidden,
    errorMessage: err.error?.message,
  };
}

export function parseMcpToolText(result: McpCallResult): string {
  const data = result.body as {
    result?: { content?: { type: string; text?: string }[] };
  };
  const text = data?.result?.content?.find((c) => c.type === 'text')?.text;
  return text ?? '';
}