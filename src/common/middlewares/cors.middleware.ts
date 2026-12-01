import { cors } from 'hono/cors';
import { env } from '@/config/env.js';

function resolveCorsOrigin(originConfig: string): string | string[] {
  if (originConfig.trim() === '*') {
    return '*';
  }
  return originConfig
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export const corsMiddleware = cors({
  origin: resolveCorsOrigin(env.CORS_ORIGIN),
  allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
  exposeHeaders: ['X-Request-ID'],
  maxAge: 86400,
});
