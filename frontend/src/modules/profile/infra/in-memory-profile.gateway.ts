import type { UserModel } from "../../auth/core/model/user.model";
import type { StoredUser } from "../../auth/infra/in-memory-auth.gateway";
import type { ProfileGateway } from "../core/gateways/profile.gateway";

export class InMemoryProfileGateway implements ProfileGateway {
  private users: StoredUser[];

  constructor(users: StoredUser[] = []) {
    this.users = users;
  }

  async update(userId: string, data: UserModel.ProfileData): Promise<UserModel.User> {
    const index = this.users.findIndex((u) => u.id === userId);
    if (index === -1) {
      throw new Error("Utilisateur introuvable");
    }
    if (this.users.some((u) => u.id !== userId && u.email === data.email)) {
      throw new Error("Cet email est déjà utilisé");
    }
    this.users[index] = { ...this.users[index], ...data };
    const { password, ...user } = this.users[index];
    return user;
  }
}
