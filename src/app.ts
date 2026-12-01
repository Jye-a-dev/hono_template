import { OpenAPIHono } from '@hono/zod-openapi';
import { notFoundHandler, onErrorHandler, openApiDefaultHook } from '@/common/errors/index.js';
import {
  corsMiddleware,
  httpLoggerMiddleware,
  rateLimitMiddleware,
  requestIdMiddleware,
  securityMiddleware,
} from '@/common/middlewares/index.js';
import { setupSwagger } from '@/common/swagger/index.js';
import type { AppEnv } from '@/common/types/app.types.js';
import { env } from '@/config/env.js';
import { exampleRoutes } from '@/modules/example/index.js';
import { healthRoutes } from '@/modules/health/index.js';

export function createApp(): OpenAPIHono<AppEnv> {
  const app = new OpenAPIHono<AppEnv>({
    defaultHook: openApiDefaultHook,
  });

  app.use('*', requestIdMiddleware);
  app.use('*', httpLoggerMiddleware);
  app.use('*', securityMiddleware);
  app.use('*', corsMiddleware);
  app.use(`${env.API_PREFIX}/*`, rateLimitMiddleware);

  const api = new OpenAPIHono<AppEnv>({
    defaultHook: openApiDefaultHook,
  });

  api.route('/', healthRoutes);
  api.route('/', exampleRoutes);

  app.route(env.API_PREFIX, api);

  setupSwagger(app);

  app.notFound(notFoundHandler);
  app.onError(onErrorHandler);

  return app;
}

export const app = createApp();
