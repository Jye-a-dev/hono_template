import type { ErrorHandler, NotFoundHandler } from 'hono';
import { HTTPException } from 'hono/http-exception';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import { ZodError, z } from 'zod';
import type { Hook } from '@hono/zod-openapi';
import { AppError } from '@/common/errors/app-error.js';
import type { AppEnv } from '@/common/types/app.types.js';
import { env } from '@/config/env.js';
import { logger } from '@/utils/logger.js';

function buildErrorBody(code: string, message: string, details?: unknown) {
  return {
    success: false as const,
    data: null,
    message,
    error: {
      code,
      ...(details !== undefined ? { details } : {}),
    },
    timestamp: new Date().toISOString(),
  };
}

export const openApiDefaultHook: Hook<unknown, AppEnv, string, Response | void> = (result, c) => {
  if (!result.success) {
    const flattened = z.flattenError(result.error);
    return c.json(buildErrorBody('VALIDATION_ERROR', 'Validation failed', flattened), 422);
  }
};

export const notFoundHandler: NotFoundHandler<AppEnv> = (c) => {
  return c.json(buildErrorBody('NOT_FOUND', `Route ${c.req.method} ${c.req.path} not found`), 404);
};

export const onErrorHandler: ErrorHandler<AppEnv> = (err, c) => {
  const requestId = c.get('requestId');

  if (err instanceof AppError) {
    if (err.statusCode >= 500) {
      logger.error({ err, requestId, path: c.req.path }, err.message);
    } else {
      logger.warn({ requestId, code: err.code, path: c.req.path }, err.message);
    }
    return c.json(buildErrorBody(err.code, err.message, err.details), err.statusCode);
  }

  if (err instanceof HTTPException) {
    const status = (
      err.status >= 400 && err.status < 600 ? err.status : 500
    ) as ContentfulStatusCode;
    logger.warn({ requestId, status, path: c.req.path }, err.message);
    return c.json(buildErrorBody('HTTP_EXCEPTION', err.message), status);
  }

  if (err instanceof ZodError) {
    const flattened = z.flattenError(err);
    return c.json(buildErrorBody('VALIDATION_ERROR', 'Validation failed', flattened), 422);
  }

  logger.error({ err, requestId, path: c.req.path }, 'Unhandled server error');

  const message =
    env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message || 'Internal server error';

  return c.json(buildErrorBody('INTERNAL_SERVER_ERROR', message), 500);
};
