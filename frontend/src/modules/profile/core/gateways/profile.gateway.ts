import type { UserModel } from "../../../auth/core/model/user.model";

export interface ProfileGateway {
  update(userId: string, data: UserModel.ProfileData): Promise<UserModel.User>;
}
