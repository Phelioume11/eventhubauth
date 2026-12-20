import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProfileForm } from "../react/components/ProfileForm";
import { createTestStore } from "../../testing/tests-environment";
import { renderWithStore } from "../../testing/render-with-store";

const emma = { id: "1", firstName: "Emma", lastName: "Petit", email: "emma@test.fr", role: "participant" as const, city: "Paris" };

describe("ProfileForm", () => {
  const profileGateway = { update: vi.fn() };

  const setup = () => {
    profileGateway.update.mockReset();
    profileGateway.update.mockImplementation(async (_id, data) => ({ ...emma, ...data }));
    const store = createTestStore({
      dependencies: { profileGateway },
      initialState: { auth: { user: emma, sessionChecked: true, sessionMessage: null, loginStatus: "success", loginError: null, registerStatus: "idle", registerError: null } },
    });
    renderWithStore(<ProfileForm />, store);
    return store;
  };

  it("pré-remplit le formulaire", () => {
    setup();
    expect(screen.getByLabelText("Prénom")).toHaveValue("Emma");
    expect(screen.getByLabelText("Ville")).toHaveValue("Paris");
  });

  it("enregistre les modifications", async () => {
    const store = setup();
    await userEvent.clear(screen.getByLabelText("Ville"));
    await userEvent.type(screen.getByLabelText("Ville"), "Lyon");
    await userEvent.click(screen.getByRole("button", { name: "Enregistrer" }));

    expect(await screen.findByText("Profil mis à jour")).toBeInTheDocument();
    expect(profileGateway.update).toHaveBeenCalledWith("1", expect.objectContaining({ city: "Lyon" }));
    expect(store.getState().auth.user?.city).toBe("Lyon");
  });

  it("affiche une erreur si l'email est invalide", async () => {
    setup();
    await userEvent.clear(screen.getByLabelText("Email"));
    await userEvent.type(screen.getByLabelText("Email"), "pasunemail");
    await userEvent.click(screen.getByRole("button", { name: "Enregistrer" }));

    expect(await screen.findByText("Email invalide")).toBeInTheDocument();
    expect(profileGateway.update).not.toHaveBeenCalled();
  });
});
