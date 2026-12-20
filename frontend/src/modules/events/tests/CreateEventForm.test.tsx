import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CreateEventForm } from "../react/components/CreateEventForm";
import { createTestStore } from "../../testing/tests-environment";
import { renderWithStore } from "../../testing/render-with-store";
import { InMemoryEventGateway } from "../infra/in-memory-event.gateway";

describe("CreateEventForm", () => {
  it("affiche l'erreur renvoyée si le titre est vide", async () => {
    renderWithStore(<CreateEventForm />, createTestStore());
    await userEvent.click(screen.getByRole("button", { name: "Créer l'événement" }));
    expect(await screen.findByText("Le titre est obligatoire")).toBeInTheDocument();
  });

  it("crée l'événement et revient à la liste", async () => {
    const eventGateway = new InMemoryEventGateway();
    renderWithStore(<CreateEventForm />, createTestStore({ dependencies: { eventGateway } }));

    await userEvent.type(screen.getByLabelText("Titre"), "Meetup React");
    await userEvent.type(screen.getByLabelText("Capacité"), "50");
    await screen.findByRole("option", { name: "Espace Confluence (Lyon)" });
    await userEvent.selectOptions(screen.getByLabelText("Lieu"), "confluence");
    await userEvent.selectOptions(screen.getByLabelText("Catégorie"), "conference");
    await userEvent.click(screen.getByRole("button", { name: "Créer l'événement" }));

    expect(await screen.findByText("Page événements")).toBeInTheDocument();
    const page = await eventGateway.list(1, 10);
    expect(page.items[0].title).toBe("Meetup React");
  });
});
