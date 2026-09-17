import { randomUUID } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

const DEFAULT_MAX_BODY_BYTES = 256 * 1024;
const mutationMethods = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function configuredOrigins() {
  return (process.env.CORS_ORIGIN ?? 'http://localhost:3001').split(',').map((origin) => origin.trim()).filter(Boolean);
}

export function sendJson(response: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}) {
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'DENY',
    'referrer-policy': 'no-referrer',
    'permissions-policy': 'camera=(), microphone=(), geolocation=()',
    'access-control-allow-origin': configuredOrigins()[0] ?? 'http://localhost:3001',
    'access-control-allow-headers': 'content-type, authorization, x-request-id',
    'access-control-allow-methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    ...headers,
  });
  response.end(JSON.stringify(body));
}

export function requestId(request: IncomingMessage) {
  const supplied = request.headers['x-request-id'];
  if (typeof supplied === 'string' && /^[A-Za-z0-9._:-]{1,100}$/.test(supplied)) return supplied;
  return randomUUID();
}

export function validateOrigin(request: IncomingMessage) {
  if (!mutationMethods.has(request.method ?? '')) return true;
  const origin = request.headers.origin;
  if (!origin) return true;
  return configuredOrigins().includes(origin);
}

export async function readJsonBody(request: IncomingMessage, maxBytes = DEFAULT_MAX_BODY_BYTES) {
  const contentLength = Number(request.headers['content-length']);
  if (Number.isFinite(contentLength) && contentLength > maxBytes) throw Object.assign(new Error('Request body is too large.'), { status: 413 });
  let size = 0;
  const chunks: Buffer[] = [];
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.byteLength;
    if (size > maxBytes) throw Object.assign(new Error('Request body is too large.'), { status: 413 });
    chunks.push(buffer);
  }
  if (size === 0) return {};
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Request body must be a JSON object.');
    return parsed as Record<string, unknown>;
  } catch (error) {
    if (error instanceof Error && error.message === 'Request body must be a JSON object.') throw Object.assign(error, { status: 400 });
    throw Object.assign(new Error('Request body must be valid JSON.'), { status: 400 });
  }
}

export function finiteInt(value: string | null, fallback: number, min: number, max: number) {
  const parsed = Number(value ?? fallback);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(parsed)));
}
