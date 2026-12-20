import type { NextFunction, Request, Response } from "express";
import type { UpdateProfileUseCase } from "../../../application/usecases/users/UpdateProfileUseCase";

export class UserController {
  constructor(private updateProfileUseCase: UpdateProfileUseCase) {}

  update = async (req: Request, res: Response, next: NextFunction) => {
    if (req.params.id !== req.user?.userId) {
      return res.status(403).json({ message: "Vous ne pouvez modifier que votre profil" });
    }
    try {
      const user = await this.updateProfileUseCase.execute(req.params.id, req.body);
      res.json(user);
    } catch (e) {
      next(e);
    }
  };
}
