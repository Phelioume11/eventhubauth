import type { Role } from "../../domain/entities/User";

export type TokenPayload = { userId: string; role: Role };

export interface TokenService {
  sign(payload: TokenPayload): string;
  verify(token: string): TokenPayload;
}
