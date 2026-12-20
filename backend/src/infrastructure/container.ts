import { GetCurrentUserUseCase } from "../application/usecases/auth/GetCurrentUserUseCase";
import { LoginUseCase } from "../application/usecases/auth/LoginUseCase";
import { RegisterUseCase } from "../application/usecases/auth/RegisterUseCase";
import { CreateEventUseCase } from "../application/usecases/events/CreateEventUseCase";
import { ListEventsUseCase } from "../application/usecases/events/ListEventsUseCase";
import { UpdateProfileUseCase } from "../application/usecases/users/UpdateProfileUseCase";
import type { PasswordHasher } from "../application/ports/PasswordHasher";
import type { TokenService } from "../application/ports/TokenService";
import type { CategoryRepositoryInterface } from "../domain/repositories/CategoryRepositoryInterface";
import type { EventRepositoryInterface } from "../domain/repositories/EventRepositoryInterface";
import type { UserRepositoryInterface } from "../domain/repositories/UserRepositoryInterface";
import type { VenueRepositoryInterface } from "../domain/repositories/VenueRepositoryInterface";
import { AuthController } from "./http/controllers/AuthController";
import { EventController } from "./http/controllers/EventController";
import { UserController } from "./http/controllers/UserController";

export type Dependencies = {
  userRepository: UserRepositoryInterface;
  eventRepository: EventRepositoryInterface;
  categoryRepository: CategoryRepositoryInterface;
  venueRepository: VenueRepositoryInterface;
  passwordHasher: PasswordHasher;
  tokenService: TokenService;
};

export const buildControllers = (deps: Dependencies) => ({
  authController: new AuthController(
    new RegisterUseCase(deps.userRepository, deps.passwordHasher),
    new LoginUseCase(deps.userRepository, deps.passwordHasher, deps.tokenService),
    new GetCurrentUserUseCase(deps.userRepository)
  ),
  eventController: new EventController(
    new CreateEventUseCase(deps.eventRepository, deps.categoryRepository),
    new ListEventsUseCase(deps.eventRepository)
  ),
  userController: new UserController(new UpdateProfileUseCase(deps.userRepository)),
});
