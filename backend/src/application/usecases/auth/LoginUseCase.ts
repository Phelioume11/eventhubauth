import { toPublicUser } from "../../../domain/entities/User";
import { UnauthorizedError } from "../../../domain/errors";
import type { UserRepositoryInterface } from "../../../domain/repositories/UserRepositoryInterface";
import type { PasswordHasher } from "../../ports/PasswordHasher";
import type { TokenService } from "../../ports/TokenService";

export class LoginUseCase {
  constructor(
    private userRepository: UserRepositoryInterface,
    private passwordHasher: PasswordHasher,
    private tokenService: TokenService
  ) {}

  async execute(email: string, password: string) {
    if (!email || !password) {
      throw new UnauthorizedError("Email ou mot de passe incorrect");
    }
    const user = await this.userRepository.findByEmail(email);
    if (!user || !(await this.passwordHasher.compare(password, user.passwordHash))) {
      throw new UnauthorizedError("Email ou mot de passe incorrect");
    }
    const token = this.tokenService.sign({ userId: user.id, role: user.role });
    return { user: toPublicUser(user), token };
  }
}
