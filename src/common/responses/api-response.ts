import type { Context } from 'hono';
import { z } from '@hono/zod-openapi';

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message: string;
  timestamp: string;
}

export interface ApiErrorPayload {
  code: string;
  details?: unknown;
}

export interface ApiErrorResponse {
  success: false;
  data: null;
  message: string;
  error: ApiErrorPayload;
  timestamp: string;
}

export const ErrorDetailSchema = z.object({
  code: z.string().openapi({ example: 'BAD_REQUEST' }),
  details: z.unknown().optional(),
});

export const ErrorResponseSchema = z
  .object({
    success: z.literal(false).openapi({ example: false }),
    data: z.null().openapi({ example: null }),
    message: z.string().openapi({ example: 'An error occurred' }),
    error: ErrorDetailSchema,
    timestamp: z.iso.datetime().openapi({ example: '2026-01-01T00:00:00.000Z' }),
  })
  .openapi('ErrorResponse');

export function createSuccessResponseSchema<T extends z.ZodType>(
  dataSchema: T,
  schemaName?: string,
) {
  const schema = z.object({
    success: z.literal(true).openapi({ example: true }),
    data: dataSchema,
    message: z.string().openapi({ example: 'Success' }),
    timestamp: z.iso.datetime().openapi({ example: '2026-01-01T00:00:00.000Z' }),
  });

  return schemaName ? schema.openapi(schemaName) : schema;
}

export function ok<T>(c: Context, data: T, message = 'Success') {
  return c.json(
    {
      success: true as const,
      data,
      message,
      timestamp: new Date().toISOString(),
    },
    200,
  );
}

export function created<T>(c: Context, data: T, message = 'Created') {
  return c.json(
    {
      success: true as const,
      data,
      message,
      timestamp: new Date().toISOString(),
    },
    201,
  );
}
