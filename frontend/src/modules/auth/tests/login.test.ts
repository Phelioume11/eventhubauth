import { createTestStore } from "../../testing/tests-environment";
import { InMemoryAuthGateway } from "../infra/in-memory-auth.gateway";
import { login } from "../core/usecases/login.usecase";

describe("login", () => {
  const authGateway = new InMemoryAuthGateway([
    { id: "1", firstName: "Emma", lastName: "Petit", email: "emma@test.fr", password: "Eventhub2026!", role: "participant" },
  ]);

  it("connecte l'utilisateur", async () => {
    const store = createTestStore({ dependencies: { authGateway } });
    await store.dispatch(login({ email: "emma@test.fr", password: "Eventhub2026!" }));
    expect(store.getState().auth.user?.firstName).toBe("Emma");
    expect(store.getState().auth.user).not.toHaveProperty("password");
  });

  it("renvoie une erreur si le mot de passe est faux", async () => {
    const store = createTestStore({ dependencies: { authGateway } });
    await store.dispatch(login({ email: "emma@test.fr", password: "faux" }));
    expect(store.getState().auth.user).toBeNull();
    expect(store.getState().auth.loginError).toBe("Email ou mot de passe incorrect");
  });

  it("n'appelle pas la gateway si un champ est vide", async () => {
    const fakeGateway = { register: vi.fn(), login: vi.fn(), me: vi.fn(), logout: vi.fn() };
    const store = createTestStore({ dependencies: { authGateway: fakeGateway } });
    await store.dispatch(login({ email: "", password: "" }));
    expect(fakeGateway.login).not.toHaveBeenCalled();
    expect(store.getState().auth.loginError).toBe("Veuillez remplir tous les champs");
  });
});
