import { db } from "@/db";
import { paciente } from "@/db/schema";
import { desc } from "drizzle-orm";
import { cacheTag } from "next/cache";

export async function getPatients() {
  "use cache";
  cacheTag("pacientes");
  try {
    const pacientes = await db
      .select()
      .from(paciente)
      .orderBy(desc(paciente.fechaCreacion));
    return {
      data: pacientes,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: "Error al obtener los pacientes.",
    };
  }
}
