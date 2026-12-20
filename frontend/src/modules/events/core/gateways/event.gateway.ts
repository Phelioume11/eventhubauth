import type { EventModel } from "../model/event.model";

export interface EventGateway {
  list(page: number, limit: number): Promise<EventModel.Page>;
  create(data: EventModel.CreateData): Promise<EventModel.Event>;
  categories(): Promise<EventModel.Category[]>;
  venues(): Promise<EventModel.Venue[]>;
}
