import { ListEventsUseCase } from "../src/application/usecases/events/ListEventsUseCase";
import { Event } from "../src/domain/entities/Event";
import { InMemoryEventRepository } from "../src/infrastructure/repositories/InMemoryEventRepository";

const fill = async (repo: InMemoryEventRepository, count: number) => {
  const now = new Date();
  for (let i = 0; i < count; i++) {
    await repo.save(
      Event.create(
        {
          title: `Event ${i + 1}`,
          startDate: new Date(now.getTime() + (i + 1) * 86400000),
          venueId: "v1",
          capacity: 10,
          organizerId: "u1",
          categoryId: "c1",
        },
        now
      )
    );
  }
};

describe("ListEventsUseCase", () => {
  it("renvoie la première page triée par date", async () => {
    const repo = new InMemoryEventRepository();
    await fill(repo, 23);
    const result = await new ListEventsUseCase(repo).execute({ page: 1, limit: 10 });
    expect(result.items).toHaveLength(10);
    expect(result.items[0].props.title).toBe("Event 1");
    expect(result.total).toBe(23);
    expect(result.totalPages).toBe(3);
  });

  it("renvoie la dernière page incomplète", async () => {
    const repo = new InMemoryEventRepository();
    await fill(repo, 23);
    const result = await new ListEventsUseCase(repo).execute({ page: 3, limit: 10 });
    expect(result.items).toHaveLength(3);
    expect(result.items[0].props.title).toBe("Event 21");
  });

  it("utilise des valeurs par défaut si page et limit sont absents ou faux", async () => {
    const repo = new InMemoryEventRepository();
    await fill(repo, 5);
    const result = await new ListEventsUseCase(repo).execute({ page: -2, limit: 500 });
    expect(result.page).toBe(1);
    expect(result.limit).toBe(50);
  });
});
