import { OpenAPIHono } from '@hono/zod-openapi';
import { openApiDefaultHook } from '@/common/errors/index.js';
import type { AppEnv } from '@/common/types/app.types.js';
import { getHealthController } from '@/modules/health/health.controller.js';
import { getHealthRoute } from '@/modules/health/health.schema.js';

export const healthRoutes = new OpenAPIHono<AppEnv>({
  defaultHook: openApiDefaultHook,
});

healthRoutes.openapi(getHealthRoute, getHealthController);
