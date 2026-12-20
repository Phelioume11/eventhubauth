import type { NextFunction, Request, Response } from "express";
import { ConflictError, ForbiddenError, NotFoundError, UnauthorizedError, ValidationError } from "../../../domain/errors";

export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ValidationError) return res.status(400).json({ message: err.message });
  if (err instanceof UnauthorizedError) return res.status(401).json({ message: err.message });
  if (err instanceof ForbiddenError) return res.status(403).json({ message: err.message });
  if (err instanceof NotFoundError) return res.status(404).json({ message: err.message });
  if (err instanceof ConflictError) return res.status(409).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: "Erreur serveur" });
};
