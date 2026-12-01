import { env } from '@/config/env.js';
import type { HealthStatus } from '@/modules/health/health.types.js';

export const healthService = {
  getStatus(): HealthStatus {
    return {
      status: 'ok',
      uptime: Number(process.uptime().toFixed(2)),
      version: env.APP_VERSION,
      environment: env.NODE_ENV,
    };
  },
};
