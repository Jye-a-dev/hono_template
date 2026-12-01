import { randomUUID } from 'node:crypto';
import type { MiddlewareHandler } from 'hono';
import type { AppEnv } from '@/common/types/app.types.js';

export const REQUEST_ID_HEADER = 'X-Request-ID';

export const requestIdMiddleware: MiddlewareHandler<AppEnv> = async (c, next) => {
  const incomingId = c.req.header(REQUEST_ID_HEADER);
  const requestId = incomingId && incomingId.trim().length > 0 ? incomingId.trim() : randomUUID();

  c.set('requestId', requestId);
  c.header(REQUEST_ID_HEADER, requestId);

  await next();
};
