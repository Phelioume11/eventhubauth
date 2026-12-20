import type { Event } from "../entities/Event";

export interface EventRepositoryInterface {
  save(event: Event): Promise<Event>;
  findById(id: string): Promise<Event | null>;
  findAll(page: number, limit: number): Promise<{ items: Event[]; total: number }>;
}
