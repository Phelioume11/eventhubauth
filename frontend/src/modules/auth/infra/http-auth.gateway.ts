import { ApiError, apiFetch } from "../../app/http-client";
import type { AuthGateway } from "../core/gateways/auth.gateway";
import type { UserModel } from "../core/model/user.model";

export class HttpAuthGateway implements AuthGateway {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  register(data: UserModel.RegisterData): Promise<UserModel.User> {
    return apiFetch(this.baseUrl, "/auth/register", { method: "POST", body: JSON.stringify(data) });
  }

  login(email: string, password: string): Promise<UserModel.User> {
    return apiFetch(this.baseUrl, "/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  }

  async me(): Promise<UserModel.User | null> {
    try {
      return await apiFetch<UserModel.User>(this.baseUrl, "/auth/me");
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        return null;
      }
      throw e;
    }
  }

  async logout(): Promise<void> {
    await apiFetch(this.baseUrl, "/auth/logout", { method: "POST" });
  }
}
