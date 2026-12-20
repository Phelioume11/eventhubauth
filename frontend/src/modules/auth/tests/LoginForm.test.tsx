import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "../react/components/LoginForm";
import { createTestStore } from "../../testing/tests-environment";
import { renderWithStore } from "../../testing/render-with-store";
import { InMemoryAuthGateway } from "../infra/in-memory-auth.gateway";

describe("LoginForm", () => {
  const setup = () => {
    const authGateway = new InMemoryAuthGateway([
      { id: "1", firstName: "Emma", lastName: "Petit", email: "emma@test.fr", password: "Eventhub2026!", role: "participant" },
    ]);
    const store = createTestStore({ dependencies: { authGateway } });
    renderWithStore(<LoginForm />, store);
    return store;
  };

  it("affiche les champs", () => {
    setup();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Mot de passe")).toBeInTheDocument();
  });

  it("affiche un message si les champs sont vides", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: "Se connecter" }));
    expect(await screen.findByText("Veuillez remplir tous les champs")).toBeInTheDocument();
  });

  it("affiche une erreur avec un mauvais mot de passe", async () => {
    setup();
    await userEvent.type(screen.getByLabelText("Email"), "emma@test.fr");
    await userEvent.type(screen.getByLabelText("Mot de passe"), "mauvais");
    await userEvent.click(screen.getByRole("button", { name: "Se connecter" }));
    expect(await screen.findByText("Email ou mot de passe incorrect")).toBeInTheDocument();
  });

  it("redirige vers les événements si la connexion réussit", async () => {
    const store = setup();
    await userEvent.type(screen.getByLabelText("Email"), "emma@test.fr");
    await userEvent.type(screen.getByLabelText("Mot de passe"), "Eventhub2026!");
    await userEvent.click(screen.getByRole("button", { name: "Se connecter" }));
    expect(await screen.findByText("Page événements")).toBeInTheDocument();
    expect(store.getState().auth.user?.email).toBe("emma@test.fr");
  });
});
