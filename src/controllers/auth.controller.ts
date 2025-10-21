import type { Request, Response } from "express";
import authService from "../services/auth.service.js";

class AuthController {
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      await authService.login(email, password);
      return res.status(200).json("logado com sucesso");
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}

export default new AuthController();
