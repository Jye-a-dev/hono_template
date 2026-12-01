import { serve } from '@hono/node-server';
import { app } from '@/app.js';
import { env } from '@/config/env.js';
import { logger } from '@/utils/logger.js';

const server = serve(
  {
    fetch: app.fetch,
    port: env.PORT,
    hostname: '0.0.0.0',
  },
  (info) => {
    logger.info(
      {
        port: info.port,
        environment: env.NODE_ENV,
        healthUrl: `http://localhost:${info.port}${env.API_PREFIX}/health`,
        swaggerUrl: `http://localhost:${info.port}${env.SWAGGER_PATH}`,
      },
      `${env.APP_NAME} is running`,
    );
  },
);

function shutdown(signal: NodeJS.Signals): void {
  logger.info({ signal }, 'Graceful shutdown initiated');
  server.close((err) => {
    if (err) {
      logger.error({ err }, 'Error while closing HTTP server');
      process.exit(1);
    }
    logger.info('HTTP server closed cleanly');
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
