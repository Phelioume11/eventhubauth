import { randomUUID } from "node:crypto";
import { toPublicUser, type Role } from "../../../domain/entities/User";
import { ConflictError, ValidationError } from "../../../domain/errors";
import type { UserRepositoryInterface } from "../../../domain/repositories/UserRepositoryInterface";
import type { PasswordHasher } from "../../ports/PasswordHasher";
import { isPasswordValid } from "./passwordRules";

export type RegisterInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: Role;
};

export class RegisterUseCase {
  constructor(private userRepository: UserRepositoryInterface, private passwordHasher: PasswordHasher) {}

  async execute(input: RegisterInput) {
    if (!input.firstName?.trim() || !input.lastName?.trim() || !input.email?.trim() || !input.password) {
      throw new ValidationError("Tous les champs sont obligatoires");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      throw new ValidationError("Email invalide");
    }
    if (!isPasswordValid(input.password)) {
      throw new ValidationError("Le mot de passe ne respecte pas les critères");
    }
    if (input.role !== "participant" && input.role !== "organizer") {
      throw new ValidationError("Rôle invalide");
    }

    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      throw new ConflictError("Un compte existe déjà avec cet email");
    }

    const user = await this.userRepository.save({
      id: randomUUID(),
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      email: input.email.trim().toLowerCase(),
      passwordHash: await this.passwordHasher.hash(input.password),
      role: input.role,
      createdAt: new Date(),
    });

    return toPublicUser(user);
  }
}
