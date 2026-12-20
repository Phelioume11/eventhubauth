import type { UserModel } from "../model/user.model";

export interface AuthGateway {
  register(data: UserModel.RegisterData): Promise<UserModel.User>;
  login(email: string, password: string): Promise<UserModel.User>;
  me(): Promise<UserModel.User | null>;
  logout(): Promise<void>;
}
