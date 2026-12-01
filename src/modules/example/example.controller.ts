import type { RouteHandler } from '@hono/zod-openapi';
import { created, ok } from '@/common/responses/index.js';
import type { AppEnv } from '@/common/types/app.types.js';
import type {
  createExampleRoute,
  deleteExampleRoute,
  getExampleByIdRoute,
  listExamplesRoute,
  updateExampleRoute,
} from '@/modules/example/example.schema.js';
import { exampleService } from '@/modules/example/example.service.js';

export const listExamplesController: RouteHandler<typeof listExamplesRoute, AppEnv> = (c) => {
  const query = c.req.valid('query');
  const items = exampleService.list(query);
  return ok(c, items, 'Examples retrieved successfully');
};

export const getExampleByIdController: RouteHandler<typeof getExampleByIdRoute, AppEnv> = (c) => {
  const { id } = c.req.valid('param');
  const item = exampleService.getById(id);
  return ok(c, item, 'Example retrieved successfully');
};

export const createExampleController: RouteHandler<typeof createExampleRoute, AppEnv> = (c) => {
  const body = c.req.valid('json');
  const item = exampleService.create(body);
  return created(c, item, 'Example created successfully');
};

export const updateExampleController: RouteHandler<typeof updateExampleRoute, AppEnv> = (c) => {
  const { id } = c.req.valid('param');
  const body = c.req.valid('json');
  const item = exampleService.update(id, body);
  return ok(c, item, 'Example updated successfully');
};

export const deleteExampleController: RouteHandler<typeof deleteExampleRoute, AppEnv> = (c) => {
  const { id } = c.req.valid('param');
  const result = exampleService.remove(id);
  return ok(c, { id: result.id, deleted: true as const }, 'Example deleted successfully');
};
