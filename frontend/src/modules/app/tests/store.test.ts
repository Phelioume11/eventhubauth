import { describe, it, expect } from "vitest";
import { createTestStore } from "../../testing/tests-environment";
describe("store", () => {
    it("se créé avec un état initial", () => {
        const store = createTestStore();
        expect(store.getState().auth.user).toBeNull();
        expect(store.getState().auth.loginStatus).toBe("idle");
        expect(store.getState().profile.status).toBe("idle");
    })
})
