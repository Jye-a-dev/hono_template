import type { MiddlewareHandler } from 'hono';
import { secureHeaders } from 'hono/secure-headers';
import type { AppEnv } from '@/common/types/app.types.js';
import { env } from '@/config/env.js';

const strictSecureHeaders = secureHeaders();

const docsSecureHeaders = secureHeaders({
  contentSecurityPolicy: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net'],
    styleSrc: ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net'],
    imgSrc: ["'self'", 'data:', 'https://cdn.jsdelivr.net', 'https://validator.swagger.io'],
    connectSrc: ["'self'", 'https://cdn.jsdelivr.net'],
  },
  crossOriginEmbedderPolicy: false,
});

export const securityMiddleware: MiddlewareHandler<AppEnv> = async (c, next) => {
  if (c.req.path === env.SWAGGER_PATH || c.req.path.startsWith(`${env.SWAGGER_PATH}/`)) {
    return docsSecureHeaders(c, next);
  }
  return strictSecureHeaders(c, next);
};
