import { createTestStore } from "../../testing/tests-environment";
import { InMemoryEventGateway } from "../infra/in-memory-event.gateway";
import { fetchEvents } from "../core/usecases/fetch-events.usecase";
import { ApiError } from "../../app/http-client";
import type { EventModel } from "../core/model/event.model";

const makeEvents = (n: number): EventModel.Event[] =>
  Array.from({ length: n }, (_, i) => ({
    id: String(i + 1),
    title: `Event ${i + 1}`,
    description: "",
    startDate: "2027-05-01T18:00:00.000Z",
    venueId: "v1",
    capacity: 10,
    price: 0,
    availableTickets: 10,
    organizerId: "1",
    categoryId: "c1",
    imageUrl: null,
  }));

describe("fetchEvents", () => {
  it("charge la page demandée", async () => {
    const store = createTestStore({ dependencies: { eventGateway: new InMemoryEventGateway(makeEvents(23)) } });
    await store.dispatch(fetchEvents(3));
    const state = store.getState().events;
    expect(state.items).toHaveLength(3);
    expect(state.page).toBe(3);
    expect(state.totalPages).toBe(3);
  });

  it("déconnecte l'utilisateur si la session a expiré", async () => {
    const eventGateway = new InMemoryEventGateway();
    eventGateway.list = vi.fn().mockRejectedValue(new ApiError(401, "Session expirée"));
    const store = createTestStore({
      dependencies: { eventGateway },
      initialState: {
        auth: {
          user: { id: "1", firstName: "Emma", lastName: "Petit", email: "e@t.fr", role: "participant" },
          sessionChecked: true,
          sessionMessage: null,
          loginStatus: "success",
          loginError: null,
          registerStatus: "idle",
          registerError: null,
        },
      },
    });
    await store.dispatch(fetchEvents(1));
    expect(store.getState().auth.user).toBeNull();
    expect(store.getState().auth.sessionMessage).toBe("Session expirée, reconnectez-vous");
  });
});
