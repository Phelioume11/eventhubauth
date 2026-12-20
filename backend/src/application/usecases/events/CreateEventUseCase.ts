import { Event, type NewEventData } from "../../../domain/entities/Event";
import { UnauthorizedError, ValidationError } from "../../../domain/errors";
import type { CategoryRepositoryInterface } from "../../../domain/repositories/CategoryRepositoryInterface";
import type { EventRepositoryInterface } from "../../../domain/repositories/EventRepositoryInterface";

export type CreateEventInput = Omit<NewEventData, "id">;

export class CreateEventUseCase {
  constructor(
    private eventRepository: EventRepositoryInterface,
    private categoryRepository: CategoryRepositoryInterface
  ) {}

  async execute(input: CreateEventInput) {
    if (!input.organizerId) {
      throw new UnauthorizedError("Organisateur requis");
    }
    const category = await this.categoryRepository.findById(input.categoryId);
    if (!category) {
      throw new ValidationError("Catégorie inconnue");
    }
    const event = Event.create(input, new Date());
    return this.eventRepository.save(event);
  }
}
