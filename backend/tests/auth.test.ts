import { LoginUseCase } from "../src/application/usecases/auth/LoginUseCase";
import { RegisterUseCase } from "../src/application/usecases/auth/RegisterUseCase";
import { ConflictError, UnauthorizedError, ValidationError } from "../src/domain/errors";
import { InMemoryUserRepository } from "../src/infrastructure/repositories/InMemoryUserRepository";
import { BcryptPasswordHasher } from "../src/infrastructure/security/BcryptPasswordHasher";
import { JwtTokenService } from "../src/infrastructure/security/JwtTokenService";

const hasher = new BcryptPasswordHasher(4);
const data = { firstName: "Emma", lastName: "Petit", email: "emma@test.fr", password: "Eventhub2026!", role: "participant" as const };

describe("auth", () => {
  it("inscrit un utilisateur sans renvoyer le mot de passe", async () => {
    const user = await new RegisterUseCase(new InMemoryUserRepository(), hasher).execute(data);
    expect(user.email).toBe("emma@test.fr");
    expect(user).not.toHaveProperty("passwordHash");
  });

  it("refuse un mot de passe trop faible", async () => {
    await expect(
      new RegisterUseCase(new InMemoryUserRepository(), hasher).execute({ ...data, password: "motdepasse" })
    ).rejects.toThrow(ValidationError);
  });

  it("refuse un email déjà utilisé", async () => {
    const repo = new InMemoryUserRepository();
    await new RegisterUseCase(repo, hasher).execute(data);
    await expect(new RegisterUseCase(repo, hasher).execute(data)).rejects.toThrow(ConflictError);
  });

  it("connecte avec le bon mot de passe et renvoie un token", async () => {
    const repo = new InMemoryUserRepository();
    await new RegisterUseCase(repo, hasher).execute(data);
    const tokens = new JwtTokenService("test");
    const result = await new LoginUseCase(repo, hasher, tokens).execute("emma@test.fr", "Eventhub2026!");
    expect(tokens.verify(result.token).userId).toBe(result.user.id);
  });

  it("refuse un mauvais mot de passe", async () => {
    const repo = new InMemoryUserRepository();
    await new RegisterUseCase(repo, hasher).execute(data);
    await expect(
      new LoginUseCase(repo, hasher, new JwtTokenService("test")).execute("emma@test.fr", "Faux2026!!!!!")
    ).rejects.toThrow(UnauthorizedError);
  });
});
