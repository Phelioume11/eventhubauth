import type { User } from "../../domain/entities/User";
import type { UserRepositoryInterface } from "../../domain/repositories/UserRepositoryInterface";

export class InMemoryUserRepository implements UserRepositoryInterface {
  private users: User[] = [];

  async findByEmail(email: string) {
    return this.users.find((u) => u.email === email.trim().toLowerCase()) ?? null;
  }

  async findById(id: string) {
    return this.users.find((u) => u.id === id) ?? null;
  }

  async save(user: User) {
    const index = this.users.findIndex((u) => u.id === user.id);
    if (index === -1) {
      this.users.push(user);
    } else {
      this.users[index] = user;
    }
    return user;
  }
}
