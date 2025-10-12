import { type Request, type Response } from "express";
import TaskRepository from "../repositories/task.repository.js";
import {
  createTaskSchema,
  updateTaskSchema,
} from "../schemas/tasks.schemas.js";
import type { Itask } from "../models/task.model.js";
import { z } from "zod";
import type { CreateTask, UpdateTask } from "../types/task.js";

class TaskController {
  async getAll(req: Request, res: Response) {
    try {
      const tasks: Itask[] = await TaskRepository.getAll();
      return res.status(200).json({ tasks });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Errp interno", erro: error });
    }
  }

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    try {
      if (id) {
        const task = await TaskRepository.getById(id);

        if (!task) {
          return res.status(404).json("Não existem tarefas pra este id");
        }

        return res.status(200).json({ task });
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Errp interno", erro: error });
    }
  }

  async getByCompleted(req: Request, res: Response) {
    try {
      const tasks = await TaskRepository.getByCompleted();

      return res.status(200).json({ tasks });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Errp interno", erro: error });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const validatedTask: CreateTask = createTaskSchema.parse(req.body);
      const newTask = await TaskRepository.create(validatedTask);
      res.status(201).send({ newTask });
    } catch (error) {
      console.log(error);

      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: z.treeifyError(error),
        });
      }
      return res.status(500).json({ message: "Errp interno", erro: error });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const task: UpdateTask = req.body;

      const validatedTask = updateTaskSchema.parse(task);
      if (id) {
        const updatedTask = await TaskRepository.update(id, validatedTask);

        if (!updatedTask) {
          return res
            .status(404)
            .json({ message: "Tarefa não encontrada para atualizar." });
        }

        return res.status(200).json(updatedTask);
      } else {
        return res.status(404).json("Não foi possível atualizar a task");
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: z.treeifyError(error),
        });
      }
      return res.status(500).json("Erro interno!");
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (id) {
        await TaskRepository.delete(id);

        return res.status(204).send();
      } else
        return res
          .status(400)
          .json("É necessário que o id seja passado corretamente!");
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Errp interno", erro: error });
    }
  }
}

export default new TaskController();
