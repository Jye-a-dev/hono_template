import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  APP_NAME: z.string().min(1).default('Hono Template API'),
  APP_VERSION: z.string().min(1).default('1.0.0'),
  APP_URL: z.url().default('http://localhost:3000'),
  API_PREFIX: z.string().startsWith('/').default('/api'),
  SWAGGER_PATH: z.string().startsWith('/').default('/docs'),
  CORS_ORIGIN: z.string().min(1).default('*'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60000),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(100),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error('Invalid environment variables:', z.flattenError(parsedEnv.error).fieldErrors);
  process.exit(1);
}

export const env = parsedEnv.data;
export type EnvConfig = typeof env;
