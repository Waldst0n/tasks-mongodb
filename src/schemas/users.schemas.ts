import { z } from "zod";

export const userSchema = z.object({
  fullName: z.string(),
  userName: z
    .string()
    .min(3, "Precisa ter pelo menos 3 caracteres")
    .max(8, "O nome de usuário pode conter até 8 caracteres"),
  email: z.email(),
  position: z.string(),
  password: z.string(),
});
