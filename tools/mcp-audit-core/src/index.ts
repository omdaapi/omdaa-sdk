export type JsonRpcRequest = {
  jsonrpc: '2.0';
  id: number | string;
  method: string;
  params?: Record<string, unknown>;
};

export type JsonRpcResponse<T = unknown> = {
  jsonrpc: '2.0';
  id: number | string | null;
  result?: T;
  error?: { code: number; message: string; data?: unknown };
};

export type AuditCheck = {
  key: string;
  title: string;
  pass: boolean;
  detail?: string;
  required?: boolean;
};

export type McpAuditReport = {
  endpoint: string;
  ok: boolean;
  grade: 'a' | 'b' | 'f';
  scorePercent: number;
  checks: AuditCheck[];
  counts: {
    tools: number;
    prompts: number;
    resources: number;
  };
  serverVersion?: string;
  protocolVersion?: string;
};

const DEFAULT_PROTOCOL = '2025-06-18';

let rpcId = 1;

export async function mcpRpcCall<T = unknown>(
  endpoint: string,
  method: string,
  params: Record<string, unknown> = {},
  headers: Record<string, string> = {},
): Promise<JsonRpcResponse<T>> {
  const body: JsonRpcRequest = {
    jsonrpc: '2.0',
    id: rpcId++,
    method,
    params,
  };
  const res = await fetch(endpoint.replace(/\/$/, ''), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...headers,
    },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let parsed: JsonRpcResponse<T>;
  try {
    parsed = JSON.parse(text) as JsonRpcResponse<T>;
  } catch {
    throw new Error(`Non-JSON response (${res.status}): ${text.slice(0, 200)}`);
  }
  if (!res.ok && !parsed.error) {
    throw new Error(`HTTP ${res.status}: ${text.slice(0, 200)}`);
  }
  return parsed;
}

export async function auditMcpServer(
  endpoint: string,
  options: { apiKey?: string; sampleToolCall?: string } = {},
): Promise<McpAuditReport> {
  const checks: AuditCheck[] = [];
  let tools = 0;
  let prompts = 0;
  let resources = 0;
  let serverVersion: string | undefined;
  let protocolVersion: string | undefined;

  const authHeaders: Record<string, string> = options.apiKey
    ? { Authorization: `Bearer ${options.apiKey}` }
    : {};

  const init = await mcpRpcCall<{
    protocolVersion?: string;
    serverInfo?: { version?: string; name?: string };
    capabilities?: Record<string, unknown>;
  }>(endpoint, 'initialize', {
    protocolVersion: DEFAULT_PROTOCOL,
    capabilities: {},
    clientInfo: { name: 'omdaa-mcp-audit', version: '1.0.0' },
  });

  const initOk = Boolean(init.result && !init.error);
  checks.push({
    key: 'initialize',
    title: 'initialize',
    pass: initOk,
    required: true,
    detail: init.error?.message,
  });
  if (init.result) {
    protocolVersion = init.result.protocolVersion;
    serverVersion = init.result.serverInfo?.version;
  }

  const toolsList = await mcpRpcCall<{ tools?: unknown[] }>(endpoint, 'tools/list');
  tools = toolsList.result?.tools?.length ?? 0;
  checks.push({
    key: 'tools',
    title: 'tools/list',
    pass: tools > 0,
    required: true,
    detail: tools > 0 ? `${tools} tools` : 'no tools returned',
  });

  const promptsList = await mcpRpcCall<{ prompts?: unknown[] }>(endpoint, 'prompts/list');
  prompts = promptsList.result?.prompts?.length ?? 0;
  checks.push({
    key: 'prompts',
    title: 'prompts/list',
    pass: prompts > 0,
    detail: prompts > 0 ? `${prompts} prompts` : 'optional — none',
  });

  const resourcesList = await mcpRpcCall<{ resources?: unknown[] }>(endpoint, 'resources/list');
  resources = resourcesList.result?.resources?.length ?? 0;
  checks.push({
    key: 'resources',
    title: 'resources/list',
    pass: resources > 0,
    detail: resources > 0 ? `${resources} resources` : 'optional — none',
  });

  let discoveryWithoutAuth = true;
  if (options.apiKey) {
    const unauth = await mcpRpcCall(endpoint, 'tools/list', {}, {});
    discoveryWithoutAuth = Boolean(unauth.result && !unauth.error);
  }
  checks.push({
    key: 'public_discovery',
    title: 'Public discovery (tools/list without API key)',
    pass: discoveryWithoutAuth,
    detail: discoveryWithoutAuth
      ? 'tools/list works without Bearer (LobeHub-friendly)'
      : 'requires auth even for tools/list',
  });

  let callBlockedWithoutAuth = false;
  try {
    const callUnauth = await mcpRpcCall(
      endpoint,
      'tools/call',
      {
        name: options.sampleToolCall || 'get_health',
        arguments: {},
      },
      {},
    );
    callBlockedWithoutAuth =
      Boolean(callUnauth.error) || (callUnauth.result as { isError?: boolean } | undefined)?.isError === true;
  } catch (err) {
    const msg = (err as Error).message;
    callBlockedWithoutAuth = /401|403|requires Authorization|API_KEY/i.test(msg);
  }
  checks.push({
    key: 'protected_call',
    title: 'tools/call requires auth',
    pass: callBlockedWithoutAuth,
    detail: callBlockedWithoutAuth ? 'blocked without Bearer' : 'allows unauthenticated call (risk)',
  });

  let callWithAuth: boolean | null = null;
  if (options.apiKey) {
    const callAuth = await mcpRpcCall(
      endpoint,
      'tools/call',
      { name: options.sampleToolCall || 'get_health', arguments: {} },
      authHeaders,
    );
    const content = callAuth.result as { isError?: boolean } | undefined;
    callWithAuth = Boolean(callAuth.result && !callAuth.error && !content?.isError);
    checks.push({
      key: 'validated_call',
      title: 'tools/call with API key',
      pass: callWithAuth,
      required: true,
      detail: callAuth.error?.message || (callWithAuth ? 'ok' : 'failed'),
    });
  } else {
    checks.push({
      key: 'validated_call',
      title: 'tools/call with API key',
      pass: true,
      required: false,
      detail: 'skipped — pass --api-key to validate tools/call',
    });
  }

  const required = checks.filter((c) => c.required);
  const requiredPass = required.every((c) => c.pass);
  const passCount = checks.filter((c) => c.pass).length;
  const scorePercent = Math.round((passCount / checks.length) * 100);

  let grade: 'a' | 'b' | 'f' = 'f';
  if (!requiredPass) grade = 'f';
  else if (scorePercent >= 80) grade = 'a';
  else if (scorePercent >= 60) grade = 'b';

  return {
    endpoint,
    ok: requiredPass,
    grade,
    scorePercent,
    checks,
    counts: { tools, prompts, resources },
    serverVersion,
    protocolVersion,
  };
}