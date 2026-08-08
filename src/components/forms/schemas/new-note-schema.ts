import { z } from "zod";

export const newNoteSchema = z.object({
  nota: z.string().nonempty("La nota es requerida"),
});
