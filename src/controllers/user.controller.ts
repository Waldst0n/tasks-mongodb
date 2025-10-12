import type { Request, Response } from "express";
import userService from "../services/user.service.js";
import type { User } from "../types/user.js";
import { userSchema } from "../schemas/users.schemas.js";
import z, { ZodError } from "zod";

class UserController {
  async getAll(req: Request, res: Response) {
    try {
      const users = await userService.getAll();
      return res.status(200).json({ users });
    } catch (error) {
      return res.status(500).json(error);
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (id) {
        const user = await userService.findById(id);
        return res.status(200).json({ user });
      }
    } catch (error) {
      return res.status(404).json("User not found");
    }
  }

  async create(req: Request, res: Response) {
    try {
      const validatedUser: User = userSchema.parse(req.body);
      const newUser = await userService.create(validatedUser);
      return res.status(201).json(newUser);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          message: z.treeifyError(error),
        });
      }

      return res.status(500).json(error);
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (id) {
        const validatedUser = userSchema.parse(req.body);
        const updatedUser = await userService.update(id, validatedUser);
        return res.status(200).json(updatedUser);
      }
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json(z.treeifyError(error));
      }

      return res.status(500).json(error);
    }
  }

  async deleteById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (id) {
        await userService.deleteById(id);
        return res.status(204).json();
      }
    } catch (error) {
      return res.status(500).json(error);
    }
  }
}

export default new UserController();
