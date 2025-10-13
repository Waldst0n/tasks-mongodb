import { z } from "zod";

export const createTaskSchema = z.object({
  description: z
    .string()
    .min(10, "Envie pelo menos 10 caracteres para a descrição ser aceita!"),
  completed: z.boolean().default(false).optional(),
  owner: z.string(),
});

export const updateTaskSchema = z.object({
  description: z
    .string()
    .min(10, "Envie pelo menos 10 caracteres para a descrição ser aceita!")
    .optional(),
  completed: z.boolean().default(false).optional(),
  owner: z.string(),
});
