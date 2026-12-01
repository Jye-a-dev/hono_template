import { OpenAPIHono } from '@hono/zod-openapi';
import { openApiDefaultHook } from '@/common/errors/index.js';
import type { AppEnv } from '@/common/types/app.types.js';
import {
  createExampleController,
  deleteExampleController,
  getExampleByIdController,
  listExamplesController,
  updateExampleController,
} from '@/modules/example/example.controller.js';
import {
  createExampleRoute,
  deleteExampleRoute,
  getExampleByIdRoute,
  listExamplesRoute,
  updateExampleRoute,
} from '@/modules/example/example.schema.js';

export const exampleRoutes = new OpenAPIHono<AppEnv>({
  defaultHook: openApiDefaultHook,
});

exampleRoutes.openapi(listExamplesRoute, listExamplesController);
exampleRoutes.openapi(getExampleByIdRoute, getExampleByIdController);
exampleRoutes.openapi(createExampleRoute, createExampleController);
exampleRoutes.openapi(updateExampleRoute, updateExampleController);
exampleRoutes.openapi(deleteExampleRoute, deleteExampleController);
