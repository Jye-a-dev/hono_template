import { randomUUID } from 'node:crypto';
import { ConflictError, NotFoundError } from '@/common/errors/index.js';
import type {
  CreateExampleInput,
  DeletedExampleResult,
  ExampleItem,
  ListExamplesQuery,
  UpdateExampleInput,
} from '@/modules/example/example.types.js';

const now = new Date().toISOString();

const exampleStore = new Map<string, ExampleItem>([
  [
    '550e8400-e29b-41d4-a716-446655440000',
    {
      id: '550e8400-e29b-41d4-a716-446655440000',
      name: 'First Example',
      description: 'Seeded example item for initial API inspection',
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
  ],
  [
    '550e8400-e29b-41d4-a716-446655440001',
    {
      id: '550e8400-e29b-41d4-a716-446655440001',
      name: 'Second Example',
      description: 'Inactive example item for query filtering',
      isActive: false,
      createdAt: now,
      updatedAt: now,
    },
  ],
]);

export const exampleService = {
  list(query: ListExamplesQuery = {}): ExampleItem[] {
    const items = Array.from(exampleStore.values());
    const searchLower = query.search?.toLowerCase();

    return items.filter((item) => {
      if (query.isActive !== undefined && item.isActive !== query.isActive) {
        return false;
      }
      if (searchLower) {
        const matchesName = item.name.toLowerCase().includes(searchLower);
        const matchesDesc = item.description?.toLowerCase().includes(searchLower) ?? false;
        return matchesName || matchesDesc;
      }
      return true;
    });
  },

  getById(id: string): ExampleItem {
    const item = exampleStore.get(id);
    if (!item) {
      throw new NotFoundError(`Example with id "${id}" not found`);
    }
    return item;
  },

  create(input: CreateExampleInput): ExampleItem {
    const duplicate = Array.from(exampleStore.values()).find(
      (item) => item.name.toLowerCase() === input.name.toLowerCase(),
    );
    if (duplicate) {
      throw new ConflictError(`Example with name "${input.name}" already exists`);
    }

    const timestamp = new Date().toISOString();
    const newItem: ExampleItem = {
      id: randomUUID(),
      name: input.name,
      description: input.description ?? null,
      isActive: input.isActive ?? true,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    exampleStore.set(newItem.id, newItem);
    return newItem;
  },

  update(id: string, input: UpdateExampleInput): ExampleItem {
    const existing = this.getById(id);

    if (input.name !== undefined) {
      const duplicate = Array.from(exampleStore.values()).find(
        (item) => item.id !== id && item.name.toLowerCase() === input.name?.toLowerCase(),
      );
      if (duplicate) {
        throw new ConflictError(`Example with name "${input.name}" already exists`);
      }
    }

    const updated: ExampleItem = {
      ...existing,
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
      updatedAt: new Date().toISOString(),
    };

    exampleStore.set(id, updated);
    return updated;
  },

  remove(id: string): DeletedExampleResult {
    this.getById(id);
    exampleStore.delete(id);
    return { id, deleted: true };
  },
};
