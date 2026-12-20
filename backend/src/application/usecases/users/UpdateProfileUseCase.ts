import { toPublicUser } from "../../../domain/entities/User";
import { ConflictError, NotFoundError, ValidationError } from "../../../domain/errors";
import type { UserRepositoryInterface } from "../../../domain/repositories/UserRepositoryInterface";

export type ProfileInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  city?: string;
};

export class UpdateProfileUseCase {
  constructor(private userRepository: UserRepositoryInterface) {}

  async execute(userId: string, data: ProfileInput) {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new NotFoundError("Utilisateur introuvable");

    if (!data.firstName?.trim() || !data.lastName?.trim()) {
      throw new ValidationError("Le prénom et le nom sont obligatoires");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? "")) {
      throw new ValidationError("Email invalide");
    }
    const other = await this.userRepository.findByEmail(data.email);
    if (other && other.id !== userId) {
      throw new ConflictError("Cet email est déjà utilisé");
    }

    const updated = await this.userRepository.save({
      ...user,
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone,
      city: data.city,
    });
    return toPublicUser(updated);
  }
}
