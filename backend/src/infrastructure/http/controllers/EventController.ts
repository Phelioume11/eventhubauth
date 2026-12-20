import type { NextFunction, Request, Response } from "express";
import type { CreateEventUseCase } from "../../../application/usecases/events/CreateEventUseCase";
import type { ListEventsUseCase } from "../../../application/usecases/events/ListEventsUseCase";

export class EventController {
  constructor(private createEventUseCase: CreateEventUseCase, private listEventsUseCase: ListEventsUseCase) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body = req.body ?? {};
      const dto = {
        title: body.title,
        description: body.description,
        startDate: body.startDate,
        venueId: body.venueId,
        capacity: Number(body.capacity),
        price: body.price === undefined || body.price === "" ? 0 : Number(body.price),
        availableTickets: body.availableTickets ? Number(body.availableTickets) : undefined,
        categoryId: body.categoryId,
        imageUrl: body.imageUrl || null,
        organizerId: req.user?.userId,
      };
      const event = await this.createEventUseCase.execute(dto);
      res.status(201).json(event);
    } catch (e) {
      next(e);
    }
  };

  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.listEventsUseCase.execute({
        page: Number(req.query.page),
        limit: Number(req.query.limit),
      });
      res.json(result);
    } catch (e) {
      next(e);
    }
  };
}
