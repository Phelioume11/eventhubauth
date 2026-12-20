import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { TokenPayload, TokenService } from "../../../application/ports/TokenService";

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}

export const requireAuth = (tokenService: TokenService) => (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ message: "Non authentifié" });
  }
  try {
    req.user = tokenService.verify(token);
    next();
  } catch (e) {
    if (e instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ message: "Session expirée" });
    }
    return res.status(401).json({ message: "Token invalide" });
  }
};

export const requireRole = (role: string) => (req: Request, res: Response, next: NextFunction) => {
  if (req.user?.role !== role) {
    return res.status(403).json({ message: "Action réservée aux organisateurs" });
  }
  next();
};
