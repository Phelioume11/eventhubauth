import type { Venue } from "../entities/Venue";

export interface VenueRepositoryInterface {
  findAll(): Promise<Venue[]>;
}
