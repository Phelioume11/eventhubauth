import type { CookieOptions, NextFunction, Request, Response } from "express";
import type { GetCurrentUserUseCase } from "../../../application/usecases/auth/GetCurrentUserUseCase";
import type { LoginUseCase } from "../../../application/usecases/auth/LoginUseCase";
import type { RegisterUseCase } from "../../../application/usecases/auth/RegisterUseCase";

const cookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: 60 * 60 * 1000,
};

export class AuthController {
  constructor(
    private registerUseCase: RegisterUseCase,
    private loginUseCase: LoginUseCase,
    private getCurrentUserUseCase: GetCurrentUserUseCase
  ) {}

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this.registerUseCase.execute(req.body);
      res.status(201).json(user);
    } catch (e) {
      next(e);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { user, token } = await this.loginUseCase.execute(req.body?.email, req.body?.password);
      res.cookie("token", token, cookieOptions);
      res.json(user);
    } catch (e) {
      next(e);
    }
  };

  logout = (_req: Request, res: Response) => {
    res.clearCookie("token", { ...cookieOptions, maxAge: undefined });
    res.status(204).end();
  };

  me = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this.getCurrentUserUseCase.execute(req.user!.userId);
      res.json(user);
    } catch (e) {
      next(e);
    }
  };
}
