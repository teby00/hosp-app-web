import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Escriba una dirección de correo electrónico válida"),
  password: z.string().trim().min(8, "Escriba una contraseña válida"),
});
