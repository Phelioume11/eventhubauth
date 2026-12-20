import { randomUUID } from "node:crypto";
import { ValidationError } from "../errors";

export type EventProps = {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  venueId: string;
  capacity: number;
  price: number;
  availableTickets: number;
  organizerId: string;
  categoryId: string;
  imageUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type NewEventData = {
  id?: string;
  title: string;
  description?: string;
  startDate: Date | string;
  venueId: string;
  capacity: number;
  price?: number;
  availableTickets?: number;
  organizerId?: string;
  categoryId: string;
  imageUrl?: string | null;
};

export class Event {
  readonly props: EventProps;

  private constructor(props: EventProps) {
    this.props = props;
  }

  static create(data: NewEventData, now: Date): Event {
    const title = (data.title ?? "").trim();
    if (!title) {
      throw new ValidationError("Le titre est obligatoire");
    }

    const startDate = new Date(data.startDate);
    if (isNaN(startDate.getTime())) {
      throw new ValidationError("La date de début est invalide");
    }
    if (startDate <= now) {
      throw new ValidationError("La date de début doit être dans le futur");
    }

    if (!data.venueId) {
      throw new ValidationError("Le lieu est obligatoire");
    }

    if (!Number.isInteger(data.capacity) || data.capacity < 1) {
      throw new ValidationError("La capacité doit être d'au moins 1");
    }

    const price = data.price ?? 0;
    if (typeof price !== "number" || isNaN(price) || price < 0) {
      throw new ValidationError("Le prix doit être positif");
    }

    const availableTickets = data.availableTickets ?? data.capacity;
    if (availableTickets > data.capacity) {
      throw new ValidationError("Le nombre de billets ne peut pas dépasser la capacité");
    }

    return new Event({
      id: data.id ?? randomUUID(),
      title,
      description: data.description?.trim() ?? "",
      startDate,
      venueId: data.venueId,
      capacity: data.capacity,
      price,
      availableTickets,
      organizerId: data.organizerId ?? "",
      categoryId: data.categoryId,
      imageUrl: data.imageUrl ?? null,
      createdAt: now,
      updatedAt: now,
    });
  }

  toJSON() {
    return { ...this.props };
  }
}
