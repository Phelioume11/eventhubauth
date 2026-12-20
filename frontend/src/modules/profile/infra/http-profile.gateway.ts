import { apiFetch } from "../../app/http-client";
import type { UserModel } from "../../auth/core/model/user.model";
import type { ProfileGateway } from "../core/gateways/profile.gateway";

export class HttpProfileGateway implements ProfileGateway {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  update(userId: string, data: UserModel.ProfileData): Promise<UserModel.User> {
    return apiFetch(this.baseUrl, `/users/${userId}`, { method: "PUT", body: JSON.stringify(data) });
  }
}
