import { db } from "@/db";
import { cirugia, paciente } from "@/db/schema";
import { and, eq, gte, lt } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { formatInTimeZone } from "date-fns-tz";
import { addDays } from "date-fns";

export async function getCirugias(date: string, type: "agenda" | "mes") {
  "use cache";
  cacheTag("cirugias");

  const fechaFinal = formatInTimeZone(
    addDays(date, 30),
    "America/Havana",
    "yyyy-MM-dd",
  );
  try {
    const res = await db
      .select({
        id: cirugia.id,
        paciente: {
          id: paciente.id,
          nombre: paciente.nombre,
          impresionDiagnostica: paciente.impresionDiagnostica,
        },
        fechaCirugia: cirugia.fechaCirugia,
        turno: cirugia.turno,
        tipo: cirugia.tipo,
        notas: cirugia.notas,
      })
      .from(cirugia)
      .innerJoin(paciente, eq(paciente.id, cirugia.pacienteId))
      .where(
        and(
          gte(cirugia.fechaCirugia, date),
          lt(cirugia.fechaCirugia, fechaFinal),
        ),
      );
    return { data: res, error: null };
  } catch (e) {
    console.error(e);
    return {
      data: [],
      error: "Error al obtener las cirugías",
    };
  }
}
