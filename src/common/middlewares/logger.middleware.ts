import type { MiddlewareHandler } from 'hono';
import type { AppEnv } from '@/common/types/app.types.js';
import { logger } from '@/utils/logger.js';

export const httpLoggerMiddleware: MiddlewareHandler<AppEnv> = async (c, next) => {
  const start = performance.now();

  await next();

  const durationMs = Number((performance.now() - start).toFixed(2));
  const status = c.res.status;
  const logPayload = {
    requestId: c.get('requestId'),
    method: c.req.method,
    path: c.req.path,
    status,
    durationMs,
    userAgent: c.req.header('user-agent'),
  };

  if (status >= 500) {
    logger.error(logPayload, 'HTTP request failed');
  } else if (status >= 400) {
    logger.warn(logPayload, 'HTTP request completed with client error');
  } else {
    logger.info(logPayload, 'HTTP request completed');
  }
};
