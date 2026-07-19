import { z } from "zod";

export const cirugiaSchema = z.object({
  pacienteId: z.string().nonempty("El paciente es requerido"),
  fechaCirugia: z.string().nonempty("La fecha de cirugía es requerida"),
  turno: z.optional(
    z.coerce
      .number({ message: "Turno invalido" })
      .min(1, "Turno invalido")
      .max(5),
  ),
  notas: z.optional(z.string()),
});
