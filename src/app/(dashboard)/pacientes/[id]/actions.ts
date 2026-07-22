"use server";

import { db } from "@/db";
import { paciente } from "@/db/schema";
import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";

export async function altaPaciente(id: string) {
  try {
    await db
      .update(paciente)
      .set({ fechaEliminacion: new Date() })
      .where(eq(paciente.id, id));

    updateTag("pacientes");
    updateTag("total-pacientes");
    updateTag("ultimos-ingresos");
    return { data: "Paciente dado de alta exitosamente", error: null };
  } catch (e) {
    console.error(e);
    return { data: null, error: "Error al dar de alta el paciente" };
  }
}
