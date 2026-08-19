import { db } from "@/db";
import { cirugia, paciente } from "@/db/schema";
import { and, eq, gte, sql } from "drizzle-orm";
import { cacheTag } from "next/cache";

export async function getPacienteById(id: string) {
  "use cache";
  cacheTag(`paciente-${id}`);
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

    const [res] = await db
      .select({
        id: paciente.id,
        nombre: paciente.nombre,
        ubicacion: paciente.ubicacion,
        impresionDiagnostica: paciente.impresionDiagnostica,
        historiaClinica: paciente.historiaClinica,
        notas: paciente.notas,
        edad: paciente.edad,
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
      .where(eq(paciente.id, id));

    return { data: res, error: null };
  } catch (e) {
    console.error(e);
    return { data: null, error: "Error al obtener el paciente" };
  }
}

export type ResultadoGetPacienteById = Awaited<
  ReturnType<typeof getPacienteById>
>;

export type PacienteConProximaCirugia = NonNullable<
  ResultadoGetPacienteById["data"]
>;
