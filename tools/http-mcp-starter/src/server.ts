#!/usr/bin/env node
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';

const PORT = Number(process.env.PORT || 8787);
const API_KEY = process.env.DEMO_API_KEY || 'demo-secret-key';

const TOOLS = [
  {
    name: 'echo',
    description: 'Echo text back (requires API key)',
    inputSchema: {
      type: 'object',
      properties: { text: { type: 'string' } },
      required: ['text'],
    },
  },
  {
    name: 'get_health',
    description: 'Starter MCP health',
    inputSchema: { type: 'object', properties: {} },
  },
];

const PROMPTS = [
  {
    name: 'hello',
    title: 'Say hello',
    description: 'Sample prompt',
    arguments: [{ name: 'name', required: false }],
  },
];

const RESOURCES = [
  {
    uri: 'starter://docs/readme',
    name: 'Starter docs',
    description: 'How this reference server works',
    mimeType: 'text/markdown',
  },
];

const PUBLIC_METHODS = new Set([
  'initialize',
  'tools/list',
  'prompts/list',
  'resources/list',
  'resources/templates/list',
  'prompts/get',
  'resources/read',
]);

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function bearerOk(req: IncomingMessage): boolean {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Bearer ')) return false;
  return h.slice(7).trim() === API_KEY;
}

function json(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

async function handleRpc(
  req: IncomingMessage,
  res: ServerResponse,
  msg: { id?: unknown; method?: string; params?: Record<string, unknown> },
) {
  const { id, method, params } = msg;
  if (!method) {
    json(res, 200, { jsonrpc: '2.0', id: id ?? null, error: { code: -32600, message: 'Invalid Request' } });
    return;
  }

  if (!PUBLIC_METHODS.has(method) && method !== 'tools/call' && method !== 'ping') {
    json(res, 200, { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
    return;
  }

  if (method === 'tools/call' && !bearerOk(req)) {
    json(res, 401, { success: false, message: 'Authorization: Bearer required' });
    return;
  }

  if (!PUBLIC_METHODS.has(method) && method !== 'ping' && !bearerOk(req)) {
    json(res, 401, { success: false, message: 'Authorization: Bearer required' });
    return;
  }

  let result: unknown;
  switch (method) {
    case 'initialize':
      result = {
        protocolVersion: '2025-06-18',
        capabilities: {
          tools: { listChanged: false },
          prompts: { listChanged: false },
          resources: { listChanged: false },
        },
        serverInfo: { name: 'omdaa-http-mcp-starter', version: '1.0.0' },
      };
      break;
    case 'tools/list':
      result = { tools: TOOLS };
      break;
    case 'prompts/list':
      result = { prompts: PROMPTS };
      break;
    case 'resources/list':
      result = { resources: RESOURCES };
      break;
    case 'resources/templates/list':
      result = { resourceTemplates: [] };
      break;
    case 'prompts/get':
      result = {
        description: 'Hello prompt',
        messages: [{ role: 'user', content: { type: 'text', text: `Hello ${params?.name || 'world'}` } }],
      };
      break;
    case 'resources/read':
      result = {
        contents: [
          {
            uri: params?.uri,
            mimeType: 'text/markdown',
            text: '# Omdaa HTTP MCP Starter\n\nPublic discovery; `tools/call` needs Bearer.',
          },
        ],
      };
      break;
    case 'tools/call': {
      const name = params?.name as string;
      const args = (params?.arguments || {}) as Record<string, unknown>;
      if (name === 'echo') {
        result = {
          content: [{ type: 'text', text: String(args.text || '') }],
          isError: false,
        };
      } else if (name === 'get_health') {
        result = { content: [{ type: 'text', text: 'ok' }], isError: false };
      } else {
        result = {
          content: [{ type: 'text', text: `Unknown tool: ${name}` }],
          isError: true,
        };
      }
      break;
    }
    case 'ping':
      result = {};
      break;
    default:
      json(res, 200, { jsonrpc: '2.0', id, error: { code: -32601, message: method } });
      return;
  }

  json(res, 200, { jsonrpc: '2.0', id, result });
}

export function createMcpServer() {
  return createServer(async (req, res) => {
    if (req.method !== 'POST' || req.url !== '/mcp') {
      res.statusCode = 404;
      res.end('POST /mcp only');
      return;
    }
    try {
      const raw = await readBody(req);
      const body = JSON.parse(raw) as { id?: unknown; method?: string; params?: Record<string, unknown> };
      await handleRpc(req, res, body);
    } catch (e) {
      json(res, 400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: (e as Error).message } });
    }
  });
}

import { fileURLToPath } from 'node:url';

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  const server = createMcpServer();
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`HTTP MCP starter on http://127.0.0.1:${PORT}/mcp (Bearer ${API_KEY})`);
  });
}

export { PORT, API_KEY };