import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(3, "Ingrese un nombre de al menos 3 caracteres"),
  username: z
    .string()
    .min(6, "Ingrese un nombre de usuario de al menos 6 caracteres"),
});
