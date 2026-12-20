export namespace EventModel {
  export type Event = {
    id: string;
    title: string;
    description: string;
    startDate: string;
    venueId: string;
    capacity: number;
    price: number;
    availableTickets: number;
    organizerId: string;
    categoryId: string;
    imageUrl: string | null;
  };

  export type Page = {
    items: Event[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };

  export type CreateData = {
    title: string;
    description: string;
    startDate: string;
    venueId: string;
    categoryId: string;
    capacity: number;
    price: number;
  };

  export type Category = { id: string; name: string };
  export type Venue = { id: string; name: string; city: string; capacity: number };
}
