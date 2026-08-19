import { z } from "zod";

export const pacientSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  impresionDiagnostica: z
    .string()
    .min(1, "La impresión diagnóstica es requerida"),
  ubicacion: z.string().optional(),
  notas: z.string().optional(),
  edad: z
    .number({ invalid_type_error: "La edad debe ser un numero" })
    .int("La edad debe ser un numero entero")
    .min(0, "La edad no puede ser negativa")
    .max(130, "La edad ingresada no es valida")
    .optional(),
  historiaClinica: z
    .string()
    .transform((val) => (val === "" ? undefined : val))
    .pipe(
      z
        .string()
        .regex(/^[0-9]{5}$/, "La historia clinica debe tener 5 digitos")
        .optional(),
    ),
});
