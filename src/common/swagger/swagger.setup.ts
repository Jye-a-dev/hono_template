import { swaggerUI } from '@hono/swagger-ui';
import type { OpenAPIHono } from '@hono/zod-openapi';
import type { AppEnv } from '@/common/types/app.types.js';
import { env } from '@/config/env.js';

export function setupSwagger(app: OpenAPIHono<AppEnv>): void {
  app.openAPIRegistry.registerComponent('securitySchemes', 'bearerAuth', {
    type: 'http',
    scheme: 'bearer',
    bearerFormat: 'JWT',
    description: 'JWT Bearer authentication token',
  });

  app.doc31('/docs-json', {
    openapi: '3.1.0',
    info: {
      title: env.APP_NAME,
      version: env.APP_VERSION,
      description: 'Production-ready Hono TypeScript ESM API with OpenAPI 3.1 & Zod validation',
    },
    servers: [
      {
        url: env.APP_URL,
        description: `${env.NODE_ENV} server`,
      },
    ],
  });

  app.get(
    env.SWAGGER_PATH,
    swaggerUI({
      url: '/docs-json',
    }),
  );
}
