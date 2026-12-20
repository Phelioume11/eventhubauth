import { createTestStore } from "../../testing/tests-environment";
import { InMemoryAuthGateway } from "../infra/in-memory-auth.gateway";
import { register } from "../core/usecases/register.usecase";

const data = {
  firstName: "Lucas",
  lastName: "Garcia",
  email: "lucas@test.fr",
  password: "Eventhub2026!",
  role: "participant" as const,
};

describe("register", () => {
  it("crée un compte", async () => {
    const store = createTestStore();
    await store.dispatch(register(data));
    expect(store.getState().auth.registerStatus).toBe("success");
  });

  it("refuse un email déjà utilisé", async () => {
    const authGateway = new InMemoryAuthGateway([{ ...data, id: "1" }]);
    const store = createTestStore({ dependencies: { authGateway } });
    await store.dispatch(register(data));
    expect(store.getState().auth.registerStatus).toBe("error");
    expect(store.getState().auth.registerError).toBe("Un compte existe déjà avec cet email");
  });
});
