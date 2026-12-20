import { checkPassword, isPasswordValid } from "../core/password-rules";

describe("password rules", () => {
  it("valide un mot de passe correct", () => {
    expect(isPasswordValid("Eventhub2026!")).toBe(true);
  });

  it("refuse moins de 12 caractères", () => {
    expect(isPasswordValid("Event2026!")).toBe(false);
  });

  it("refuse sans majuscule", () => {
    expect(isPasswordValid("eventhub2026!")).toBe(false);
  });

  it("refuse sans minuscule", () => {
    expect(isPasswordValid("EVENTHUB2026!")).toBe(false);
  });

  it("refuse sans chiffre", () => {
    expect(isPasswordValid("EventhubTest!")).toBe(false);
  });

  it("refuse sans caractère spécial", () => {
    expect(isPasswordValid("Eventhub20266")).toBe(false);
  });

  it("donne le détail des règles", () => {
    const result = checkPassword("abc");
    expect(result.find((r) => r.id === "lowercase")?.valid).toBe(true);
    expect(result.find((r) => r.id === "length")?.valid).toBe(false);
  });
});
