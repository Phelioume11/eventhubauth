import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RegisterForm } from "../react/components/RegisterForm";
import { createTestStore } from "../../testing/tests-environment";
import { renderWithStore } from "../../testing/render-with-store";
import { InMemoryAuthGateway } from "../infra/in-memory-auth.gateway";

describe("RegisterForm", () => {
  const fill = async (values: { [key: string]: string } = {}) => {
    const data = {
      firstName: "Emma",
      lastName: "Petit",
      email: "emma@test.fr",
      password: "Eventhub2026!",
      confirm: "Eventhub2026!",
      ...values,
    };
    if (data.firstName) await userEvent.type(screen.getByLabelText("Prénom"), data.firstName);
    if (data.lastName) await userEvent.type(screen.getByLabelText("Nom"), data.lastName);
    if (data.email) await userEvent.type(screen.getByLabelText("Email"), data.email);
    if (data.password) await userEvent.type(screen.getByLabelText("Mot de passe"), data.password);
    if (data.confirm) await userEvent.type(screen.getByLabelText("Confirmer le mot de passe"), data.confirm);
  };

  const button = () => screen.getByRole("button", { name: "Créer mon compte" });

  it("ne peut pas être soumis quand il est vide", () => {
    renderWithStore(<RegisterForm />, createTestStore());
    expect(button()).toBeDisabled();
  });

  it("ne peut pas être soumis si un champ manque", async () => {
    renderWithStore(<RegisterForm />, createTestStore());
    await fill({ lastName: "" });
    expect(button()).toBeDisabled();
  });

  it("ne peut pas être soumis si le mot de passe est trop faible", async () => {
    renderWithStore(<RegisterForm />, createTestStore());
    await fill({ password: "motdepasse", confirm: "motdepasse" });
    expect(button()).toBeDisabled();
  });

  it("affiche une erreur si les mots de passe sont différents", async () => {
    renderWithStore(<RegisterForm />, createTestStore());
    await fill({ confirm: "Eventhub2026?" });
    expect(screen.getByText("Les mots de passe ne correspondent pas")).toBeInTheDocument();
    expect(button()).toBeDisabled();
  });

  it("met à jour les règles pendant la saisie", async () => {
    renderWithStore(<RegisterForm />, createTestStore());
    expect(screen.getByTestId("rule-uppercase")).toHaveClass("invalid");
    await userEvent.type(screen.getByLabelText("Mot de passe"), "A");
    expect(screen.getByTestId("rule-uppercase")).toHaveClass("valid");
    expect(screen.getByTestId("rule-length")).toHaveClass("invalid");
  });

  it("crée le compte et redirige vers la connexion", async () => {
    const authGateway = new InMemoryAuthGateway();
    renderWithStore(<RegisterForm />, createTestStore({ dependencies: { authGateway } }));
    await fill();
    expect(button()).toBeEnabled();
    await userEvent.click(button());
    expect(await screen.findByText("Page connexion")).toBeInTheDocument();
    expect(await authGateway.login("emma@test.fr", "Eventhub2026!")).toMatchObject({ firstName: "Emma" });
  });

  it("affiche l'erreur si l'email existe déjà", async () => {
    const authGateway = new InMemoryAuthGateway([
      { id: "1", firstName: "A", lastName: "B", email: "emma@test.fr", password: "x", role: "participant" },
    ]);
    renderWithStore(<RegisterForm />, createTestStore({ dependencies: { authGateway } }));
    await fill();
    await userEvent.click(button());
    expect(await screen.findByText("Un compte existe déjà avec cet email")).toBeInTheDocument();
  });
});
