import { db } from "@/db";
import { cirugia, paciente } from "@/db/schema";
import { and, desc, eq, gte, isNull, sql } from "drizzle-orm";
import { cacheTag } from "next/cache";

export async function getPatients() {
  "use cache";
  cacheTag("pacientes");
  try {
    const proximaCirugia = db
      .select({
        pacienteId: cirugia.pacienteId,
        fechaCirugia: cirugia.fechaCirugia,
        rn: sql<number>`row_number() over (partition by ${cirugia.pacienteId} order by ${cirugia.fechaCirugia} asc)`.as(
          "rn",
        ),
      })
      .from(cirugia)
      .where(gte(cirugia.fechaCirugia, sql`now()`))
      .as("proxima_cirugia");

    const pacientes = await db
      .select({
        id: paciente.id,
        nombre: paciente.nombre,
        ubicacion: paciente.ubicacion,
        notas: paciente.notas,
        impresionDiagnostica: paciente.impresionDiagnostica,
        fechaCirugia: proximaCirugia.fechaCirugia,
      })
      .from(paciente)
      .leftJoin(
        proximaCirugia,
        and(
          eq(paciente.id, proximaCirugia.pacienteId),
          eq(proximaCirugia.rn, 1),
        ),
      )
      .where(isNull(paciente.fechaEliminacion))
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
