import type { RouteHandler } from '@hono/zod-openapi';
import { ok } from '@/common/responses/index.js';
import type { AppEnv } from '@/common/types/app.types.js';
import type { getHealthRoute } from '@/modules/health/health.schema.js';
import { healthService } from '@/modules/health/health.service.js';

export const getHealthController: RouteHandler<typeof getHealthRoute, AppEnv> = (c) => {
  const health = healthService.getStatus();
  return ok(c, health, 'Service is healthy');
};
