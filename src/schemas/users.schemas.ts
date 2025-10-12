import { z } from "zod";

export const createUserSchema = z.object({
  fullName: z.string(),
  userName: z.string(),
  email: z.email(),
  position: z.string(),
});
