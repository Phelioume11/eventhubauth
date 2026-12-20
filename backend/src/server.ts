import { InMemoryCategoryRepository } from "./infrastructure/repositories/InMemoryCategoryRepository";
import { InMemoryEventRepository } from "./infrastructure/repositories/InMemoryEventRepository";
import { InMemoryUserRepository } from "./infrastructure/repositories/InMemoryUserRepository";
import { InMemoryVenueRepository } from "./infrastructure/repositories/InMemoryVenueRepository";
import { BcryptPasswordHasher } from "./infrastructure/security/BcryptPasswordHasher";
import { JwtTokenService } from "./infrastructure/security/JwtTokenService";
import { createApp } from "./infrastructure/http/app";
import { categories, seed, venues } from "./infrastructure/seed";
import type { Dependencies } from "./infrastructure/container";

const port = Number(process.env.PORT) || 3000;
const secret = process.env.JWT_SECRET || "dev-secret-eventhub";

const deps: Dependencies = {
  userRepository: new InMemoryUserRepository(),
  eventRepository: new InMemoryEventRepository(),
  categoryRepository: new InMemoryCategoryRepository(categories),
  venueRepository: new InMemoryVenueRepository(venues),
  passwordHasher: new BcryptPasswordHasher(),
  tokenService: new JwtTokenService(secret),
};

await seed(deps);

createApp(deps, process.env.FRONT_URL).listen(port, () => {
  console.log(`API EventHub sur http://localhost:${port}`);
});
