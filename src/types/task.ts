import type z from "zod";
import type {
  createTaskSchema,
  updateTaskSchema,
} from "../schemas/tasks.schemas.js";

export type CreateTask = z.infer<typeof createTaskSchema>;
export type UpdateTask = z.infer<typeof updateTaskSchema>;
