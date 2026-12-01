import { createRoute, z } from '@hono/zod-openapi';
import { ErrorResponseSchema, createSuccessResponseSchema } from '@/common/responses/index.js';

export const ExampleItemSchema = z
  .object({
    id: z.uuid().openapi({ example: '550e8400-e29b-41d4-a716-446655440000' }),
    name: z.string().min(2).max(100).openapi({ example: 'Sample Item' }),
    description: z.string().max(500).nullable().openapi({ example: 'An example resource item' }),
    isActive: z.boolean().openapi({ example: true }),
    createdAt: z.iso.datetime().openapi({ example: '2026-01-01T00:00:00.000Z' }),
    updatedAt: z.iso.datetime().openapi({ example: '2026-01-01T00:00:00.000Z' }),
  })
  .openapi('ExampleItem');

export const ExampleParamsSchema = z.object({
  id: z.uuid().openapi({
    param: { name: 'id', in: 'path' },
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Example item UUID',
  }),
});

export const ListExamplesQuerySchema = z.object({
  search: z
    .string()
    .trim()
    .min(1)
    .optional()
    .openapi({
      param: { name: 'search', in: 'query' },
      example: 'sample',
      description: 'Filter items by name or description',
    }),
  isActive: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional()
    .openapi({
      param: { name: 'isActive', in: 'query' },
      example: 'true',
      description: 'Filter items by active status',
    }),
});

export const CreateExampleBodySchema = z
  .object({
    name: z.string().trim().min(2).max(100).openapi({ example: 'New Example' }),
    description: z
      .string()
      .trim()
      .max(500)
      .nullable()
      .optional()
      .openapi({ example: 'Created via Hono OpenAPI' }),
    isActive: z.boolean().optional().default(true).openapi({ example: true }),
  })
  .openapi('CreateExampleBody');

export const UpdateExampleBodySchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional().openapi({ example: 'Updated Example' }),
    description: z
      .string()
      .trim()
      .max(500)
      .nullable()
      .optional()
      .openapi({ example: 'Updated description' }),
    isActive: z.boolean().optional().openapi({ example: false }),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  })
  .openapi('UpdateExampleBody');

export const DeleteExampleDataSchema = z
  .object({
    id: z.uuid().openapi({ example: '550e8400-e29b-41d4-a716-446655440000' }),
    deleted: z.literal(true).openapi({ example: true }),
  })
  .openapi('DeleteExampleData');

export const ExampleListResponseSchema = createSuccessResponseSchema(
  z.array(ExampleItemSchema),
  'ExampleListResponse',
);

export const ExampleSingleResponseSchema = createSuccessResponseSchema(
  ExampleItemSchema,
  'ExampleSingleResponse',
);

export const ExampleDeleteResponseSchema = createSuccessResponseSchema(
  DeleteExampleDataSchema,
  'ExampleDeleteResponse',
);

export const listExamplesRoute = createRoute({
  method: 'get',
  path: '/examples',
  tags: ['Examples'],
  summary: 'List all examples',
  description: 'Retrieves all example items with optional search and active status filters.',
  request: {
    query: ListExamplesQuerySchema,
  },
  responses: {
    200: {
      description: 'List of examples retrieved successfully',
      content: {
        'application/json': {
          schema: ExampleListResponseSchema,
        },
      },
    },
  },
});

export const getExampleByIdRoute = createRoute({
  method: 'get',
  path: '/examples/{id}',
  tags: ['Examples'],
  summary: 'Get example by ID',
  description: 'Retrieves a single example item by UUID.',
  request: {
    params: ExampleParamsSchema,
  },
  responses: {
    200: {
      description: 'Example retrieved successfully',
      content: {
        'application/json': {
          schema: ExampleSingleResponseSchema,
        },
      },
    },
    404: {
      description: 'Example not found',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const createExampleRoute = createRoute({
  method: 'post',
  path: '/examples',
  tags: ['Examples'],
  summary: 'Create example',
  description: 'Creates a new example item.',
  request: {
    body: {
      required: true,
      content: {
        'application/json': {
          schema: CreateExampleBodySchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Example created successfully',
      content: {
        'application/json': {
          schema: ExampleSingleResponseSchema,
        },
      },
    },
    422: {
      description: 'Validation failed',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const updateExampleRoute = createRoute({
  method: 'patch',
  path: '/examples/{id}',
  tags: ['Examples'],
  summary: 'Update example',
  description: 'Partially updates an existing example item by UUID.',
  request: {
    params: ExampleParamsSchema,
    body: {
      required: true,
      content: {
        'application/json': {
          schema: UpdateExampleBodySchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Example updated successfully',
      content: {
        'application/json': {
          schema: ExampleSingleResponseSchema,
        },
      },
    },
    404: {
      description: 'Example not found',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
    422: {
      description: 'Validation failed',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});

export const deleteExampleRoute = createRoute({
  method: 'delete',
  path: '/examples/{id}',
  tags: ['Examples'],
  summary: 'Delete example',
  description: 'Deletes an existing example item by UUID.',
  request: {
    params: ExampleParamsSchema,
  },
  responses: {
    200: {
      description: 'Example deleted successfully',
      content: {
        'application/json': {
          schema: ExampleDeleteResponseSchema,
        },
      },
    },
    404: {
      description: 'Example not found',
      content: {
        'application/json': {
          schema: ErrorResponseSchema,
        },
      },
    },
  },
});
