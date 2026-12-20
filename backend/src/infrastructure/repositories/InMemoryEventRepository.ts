import type { Event } from "../../domain/entities/Event";
import type { EventRepositoryInterface } from "../../domain/repositories/EventRepositoryInterface";

export class InMemoryEventRepository implements EventRepositoryInterface {
  private events = new Map<string, Event>();

  async save(event: Event): Promise<Event> {
    this.events.set(event.props.id, event);
    return event;
  }

  async findById(id: string): Promise<Event | null> {
    return this.events.get(id) ?? null;
  }

  async findAll(page: number, limit: number) {
    const all = [...this.events.values()].sort(
      (a, b) => a.props.startDate.getTime() - b.props.startDate.getTime()
    );
    const start = (page - 1) * limit;
    return { items: all.slice(start, start + limit), total: all.length };
  }
}
