import { createRoute, z } from '@hono/zod-openapi';
import { createSuccessResponseSchema } from '@/common/responses/index.js';

export const HealthDataSchema = z
  .object({
    status: z.literal('ok').openapi({ example: 'ok' }),
    uptime: z.number().openapi({ example: 42.15 }),
    version: z.string().openapi({ example: '1.0.0' }),
    environment: z.string().openapi({ example: 'development' }),
  })
  .openapi('HealthData');

export const HealthResponseSchema = createSuccessResponseSchema(HealthDataSchema, 'HealthResponse');

export const getHealthRoute = createRoute({
  method: 'get',
  path: '/health',
  tags: ['Health'],
  summary: 'Health check',
  description: 'Returns service health status, process uptime, version, and runtime environment.',
  responses: {
    200: {
      description: 'Service is healthy',
      content: {
        'application/json': {
          schema: HealthResponseSchema,
        },
      },
    },
  },
});
