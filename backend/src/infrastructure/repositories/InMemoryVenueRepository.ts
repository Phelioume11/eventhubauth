import type { Venue } from "../../domain/entities/Venue";
import type { VenueRepositoryInterface } from "../../domain/repositories/VenueRepositoryInterface";

export class InMemoryVenueRepository implements VenueRepositoryInterface {
  constructor(private venues: Venue[] = []) {}

  async findAll() {
    return [...this.venues];
  }
}
