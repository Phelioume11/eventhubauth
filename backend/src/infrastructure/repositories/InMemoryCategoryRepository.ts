import type { Category } from "../../domain/entities/Category";
import type { CategoryRepositoryInterface } from "../../domain/repositories/CategoryRepositoryInterface";

export class InMemoryCategoryRepository implements CategoryRepositoryInterface {
  constructor(private categories: Category[] = []) {}

  async findById(id: string) {
    return this.categories.find((c) => c.id === id) ?? null;
  }

  async findAll() {
    return [...this.categories];
  }
}
