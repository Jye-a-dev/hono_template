export interface ExampleItem {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExampleInput {
  name: string;
  description?: string | null;
  isActive?: boolean;
}

export interface UpdateExampleInput {
  name?: string;
  description?: string | null;
  isActive?: boolean;
}

export interface ListExamplesQuery {
  search?: string;
  isActive?: boolean;
}

export interface DeletedExampleResult {
  id: string;
  deleted: boolean;
}
