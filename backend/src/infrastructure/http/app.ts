import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { buildControllers, type Dependencies } from "../container";
import { errorHandler } from "./middlewares/errorHandler";
import { requireAuth, requireRole } from "./middlewares/requireAuth";

export const createApp = (deps: Dependencies, frontUrl = "http://localhost:5173") => {
  const app = express();
  const { authController, eventController, userController } = buildControllers(deps);
  const auth = requireAuth(deps.tokenService);

  app.use(cors({ origin: frontUrl, credentials: true }));
  app.use(express.json());
  app.use(cookieParser());

  app.post("/auth/register", authController.register);
  app.post("/auth/login", authController.login);
  app.post("/auth/logout", authController.logout);
  app.get("/auth/me", auth, authController.me);

  app.put("/users/:id", auth, userController.update);

  app.get("/events", auth, eventController.list);
  app.post("/events", auth, requireRole("organizer"), eventController.create);

  app.get("/categories", auth, async (_req, res) => {
    res.json(await deps.categoryRepository.findAll());
  });
  app.get("/venues", auth, async (_req, res) => {
    res.json(await deps.venueRepository.findAll());
  });

  app.use(errorHandler);
  return app;
};
