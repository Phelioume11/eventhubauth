import { createTestStore } from "../../testing/tests-environment";
import { InMemoryProfileGateway } from "../infra/in-memory-profile.gateway";
import { updateProfile } from "../core/usecases/update-profile.usecase";

const emma = { id: "1", firstName: "Emma", lastName: "Petit", email: "emma@test.fr", role: "participant" as const };

describe("updateProfile", () => {
  it("met à jour l'utilisateur connecté", async () => {
    const profileGateway = new InMemoryProfileGateway([{ ...emma, password: "x" }]);
    const store = createTestStore({
      dependencies: { profileGateway },
      initialState: { auth: { user: emma, sessionChecked: true, sessionMessage: null, loginStatus: "success", loginError: null, registerStatus: "idle", registerError: null } },
    });

    await store.dispatch(updateProfile({ firstName: "Emma", lastName: "Petit", email: "emma@test.fr", phone: "0600000000", city: "Lyon" }));

    expect(store.getState().profile.status).toBe("success");
    expect(store.getState().auth.user?.city).toBe("Lyon");
  });

  it("refuse si personne n'est connecté", async () => {
    const store = createTestStore();
    await store.dispatch(updateProfile({ firstName: "A", lastName: "B", email: "a@b.fr", phone: "", city: "" }));
    expect(store.getState().profile.error).toBe("Vous devez être connecté");
  });
});
