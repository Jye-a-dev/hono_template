import type { Context } from 'hono';
import { rateLimiter } from 'hono-rate-limiter';
import type { AppEnv } from '@/common/types/app.types.js';
import { env } from '@/config/env.js';

function getClientKey(c: Context<AppEnv>): string {
  const forwardedFor = c.req.header('x-forwarded-for');
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp) return firstIp;
  }

  return c.req.header('x-real-ip') ?? 'local-client';
}

export const rateLimitMiddleware = rateLimiter<AppEnv>({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  limit: env.RATE_LIMIT_MAX,
  standardHeaders: 'draft-6',
  keyGenerator: getClientKey,
  handler: (c) => {
    return c.json(
      {
        success: false,
        data: null,
        message: 'Too many requests, please try again later.',
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
        },
        timestamp: new Date().toISOString(),
      },
      429,
    );
  },
});
