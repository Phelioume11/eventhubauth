import { apiFetch } from "../../app/http-client";
import type { EventGateway } from "../core/gateways/event.gateway";
import type { EventModel } from "../core/model/event.model";

export class HttpEventGateway implements EventGateway {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  list(page: number, limit: number): Promise<EventModel.Page> {
    return apiFetch(this.baseUrl, `/events?page=${page}&limit=${limit}`);
  }

  create(data: EventModel.CreateData): Promise<EventModel.Event> {
    return apiFetch(this.baseUrl, "/events", { method: "POST", body: JSON.stringify(data) });
  }

  categories(): Promise<EventModel.Category[]> {
    return apiFetch(this.baseUrl, "/categories");
  }

  venues(): Promise<EventModel.Venue[]> {
    return apiFetch(this.baseUrl, "/venues");
  }
}
