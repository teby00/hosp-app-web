import { z } from "zod";

export const pacientSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  impresionDiagnostica: z
    .string()
    .min(1, "La impresión diagnóstica es requerida"),
  fechaNacimiento: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida")
    .optional(),
  ubicacion: z.string().optional(),
  notas: z.string().optional(),
});
