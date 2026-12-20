import type { EventRepositoryInterface } from "../../../domain/repositories/EventRepositoryInterface";

export class ListEventsUseCase {
  constructor(private eventRepository: EventRepositoryInterface) {}

  async execute(params: { page?: number; limit?: number }) {
    let page = Number(params.page) || 1;
    let limit = Number(params.limit) || 10;
    if (page < 1) page = 1;
    if (limit < 1) limit = 10;
    if (limit > 50) limit = 50;

    const { items, total } = await this.eventRepository.findAll(page, limit);

    return {
      items,
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  }
}
