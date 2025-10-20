import type z from "zod";
import type { taskSchema } from "../schemas/tasks.schemas.js";

export type Task = z.infer<typeof taskSchema>;
