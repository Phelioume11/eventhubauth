import jwt from "jsonwebtoken";
import type { TokenPayload, TokenService } from "../../application/ports/TokenService";

export class JwtTokenService implements TokenService {
  constructor(private secret: string, private expiresIn: number = 3600) {}

  sign(payload: TokenPayload) {
    return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
  }

  verify(token: string): TokenPayload {
    const decoded = jwt.verify(token, this.secret) as jwt.JwtPayload;
    return { userId: decoded.userId, role: decoded.role };
  }
}
