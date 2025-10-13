import { z } from "zod";

import { userSchema } from "../schemas/users.schemas.js";

export type User = z.infer<typeof userSchema>;
