import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(6, "Escriba un nombre de usuario válido"),
  password: z.string().trim().min(8, "Escriba una contraseña válida"),
});
