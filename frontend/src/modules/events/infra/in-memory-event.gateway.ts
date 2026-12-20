import type { EventGateway } from "../core/gateways/event.gateway";
import type { EventModel } from "../core/model/event.model";

export class InMemoryEventGateway implements EventGateway {
  private events: EventModel.Event[];

  constructor(events: EventModel.Event[] = []) {
    this.events = events;
  }

  async list(page: number, limit: number): Promise<EventModel.Page> {
    const start = (page - 1) * limit;
    return {
      items: this.events.slice(start, start + limit),
      page,
      limit,
      total: this.events.length,
      totalPages: Math.max(1, Math.ceil(this.events.length / limit)),
    };
  }

  async create(data: EventModel.CreateData): Promise<EventModel.Event> {
    if (!data.title.trim()) {
      throw new Error("Le titre est obligatoire");
    }
    const event = {
      ...data,
      id: String(this.events.length + 1),
      availableTickets: data.capacity,
      organizerId: "1",
      imageUrl: null,
    };
    this.events.push(event);
    return event;
  }

  async categories() {
    return [{ id: "conference", name: "Conférence" }];
  }

  async venues() {
    return [{ id: "confluence", name: "Espace Confluence", city: "Lyon", capacity: 300 }];
  }
}
