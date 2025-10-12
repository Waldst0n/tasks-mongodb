import { z } from "zod";

import { createUserSchema } from "../schemas/users.schemas.js";

export type User = z.infer<typeof createUserSchema>;
