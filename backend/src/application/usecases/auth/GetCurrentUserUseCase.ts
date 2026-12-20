import { toPublicUser } from "../../../domain/entities/User";
import { UnauthorizedError } from "../../../domain/errors";
import type { UserRepositoryInterface } from "../../../domain/repositories/UserRepositoryInterface";

export class GetCurrentUserUseCase {
  constructor(private userRepository: UserRepositoryInterface) {}

  async execute(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new UnauthorizedError("Session expirée");
    }
    return toPublicUser(user);
  }
}
