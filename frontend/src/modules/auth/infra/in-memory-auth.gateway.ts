import type { AuthGateway } from "../core/gateways/auth.gateway";
import type { UserModel } from "../core/model/user.model";

export type StoredUser = UserModel.User & { password: string };

export class InMemoryAuthGateway implements AuthGateway {
  private users: StoredUser[];
  private delay: number;
  private current: UserModel.User | null = null;

  constructor(users: StoredUser[] = [], delay = 0) {
    this.users = users;
    this.delay = delay;
  }

  async register(data: UserModel.RegisterData): Promise<UserModel.User> {
    await this.wait();
    if (this.users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      throw new Error("Un compte existe déjà avec cet email");
    }
    const user: StoredUser = { ...data, id: String(this.users.length + 1) };
    this.users.push(user);
    return this.withoutPassword(user);
  }

  async login(email: string, password: string): Promise<UserModel.User> {
    await this.wait();
    const user = this.users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) {
      throw new Error("Email ou mot de passe incorrect");
    }
    this.current = this.withoutPassword(user);
    return this.current;
  }

  async me(): Promise<UserModel.User | null> {
    return this.current;
  }

  async logout(): Promise<void> {
    this.current = null;
  }

  private withoutPassword(user: StoredUser): UserModel.User {
    const { password, ...rest } = user;
    return rest;
  }

  private wait() {
    return new Promise((resolve) => setTimeout(resolve, this.delay));
  }
}
