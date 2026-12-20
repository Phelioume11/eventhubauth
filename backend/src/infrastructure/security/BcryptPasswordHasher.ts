import bcrypt from "bcryptjs";
import type { PasswordHasher } from "../../application/ports/PasswordHasher";

export class BcryptPasswordHasher implements PasswordHasher {
  constructor(private rounds = 10) {}

  hash(password: string) {
    return bcrypt.hash(password, this.rounds);
  }

  compare(password: string, hash: string) {
    return bcrypt.compare(password, hash);
  }
}
