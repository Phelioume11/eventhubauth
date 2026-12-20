import type { Category } from "../entities/Category";

export interface CategoryRepositoryInterface {
  findById(id: string): Promise<Category | null>;
  findAll(): Promise<Category[]>;
}
