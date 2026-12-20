import { CreateEventUseCase } from "../src/application/usecases/events/CreateEventUseCase";
import { UnauthorizedError, ValidationError } from "../src/domain/errors";
import { InMemoryCategoryRepository } from "../src/infrastructure/repositories/InMemoryCategoryRepository";
import { InMemoryEventRepository } from "../src/infrastructure/repositories/InMemoryEventRepository";

const tomorrow = () => new Date(Date.now() + 24 * 60 * 60 * 1000);

const validInput = () => ({
  title: "Meetup TypeScript",
  description: "Deux talks et un apéro",
  startDate: tomorrow(),
  venueId: "confluence",
  capacity: 100,
  price: 10,
  organizerId: "u-orga",
  categoryId: "conference",
});

describe("CreateEventUseCase", () => {
  let eventRepository: InMemoryEventRepository;
  let useCase: CreateEventUseCase;

  beforeEach(() => {
    eventRepository = new InMemoryEventRepository();
    useCase = new CreateEventUseCase(eventRepository, new InMemoryCategoryRepository([{ id: "conference", name: "Conférence" }]));
  });

  it("crée un événement avec des données valides et renvoie son id", async () => {
    const event = await useCase.execute(validInput());
    expect(event.props.id).toBeDefined();
    expect(await eventRepository.findById(event.props.id)).not.toBeNull();
  });

  it("échoue sans titre", async () => {
    await expect(useCase.execute({ ...validInput(), title: "  " })).rejects.toThrow(ValidationError);
  });

  it("échoue avec une date dans le passé", async () => {
    await expect(useCase.execute({ ...validInput(), startDate: new Date("2020-01-01") })).rejects.toThrow(
      "La date de début doit être dans le futur"
    );
  });

  it("échoue sans lieu", async () => {
    await expect(useCase.execute({ ...validInput(), venueId: "" })).rejects.toThrow("Le lieu est obligatoire");
  });

  it("échoue avec une capacité négative ou nulle", async () => {
    await expect(useCase.execute({ ...validInput(), capacity: 0 })).rejects.toThrow(ValidationError);
    await expect(useCase.execute({ ...validInput(), capacity: -5 })).rejects.toThrow(ValidationError);
  });

  it("échoue avec une catégorie inconnue", async () => {
    await expect(useCase.execute({ ...validInput(), categoryId: "cuisine" })).rejects.toThrow("Catégorie inconnue");
  });

  it("échoue sans organisateur authentifié", async () => {
    await expect(useCase.execute({ ...validInput(), organizerId: undefined })).rejects.toThrow(UnauthorizedError);
  });

  it("échoue si le prix est négatif", async () => {
    await expect(useCase.execute({ ...validInput(), price: -1 })).rejects.toThrow("Le prix doit être positif");
  });

  it("échoue s'il y a plus de billets que de places", async () => {
    await expect(useCase.execute({ ...validInput(), availableTickets: 150 })).rejects.toThrow(
      "Le nombre de billets ne peut pas dépasser la capacité"
    );
  });

  it("met les billets disponibles égaux à la capacité par défaut", async () => {
    const event = await useCase.execute(validInput());
    expect(event.props.availableTickets).toBe(100);
  });
});
