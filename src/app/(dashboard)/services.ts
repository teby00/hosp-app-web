import { db } from "@/db";
import { cirugia, paciente } from "@/db/schema";
import { subDays } from "date-fns";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import { desc, eq, gte, isNull } from "drizzle-orm";
import { cacheTag } from "next/cache";

export async function getTotalPacientes() {
  "use cache";
  cacheTag("total-pacientes");
  try {
    const pacientesIngresados = await db.$count(
      paciente,
      isNull(paciente.fechaEliminacion),
    );
    return {
      data: pacientesIngresados,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: "Error al obtener el total de pacientes",
    };
  }
}

export async function getCirugiasProgramadas() {
  "use cache";
  cacheTag("cirugias-programadas");
  try {
    const hoy = formatInTimeZone(new Date(), "America/Havana", "yyyy-MM-dd");
    const cirugias = await db.$count(cirugia, eq(cirugia.fechaCirugia, hoy));
    return {
      data: cirugias,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: "Error al obtener las cirugías programadas",
    };
  }
}

export async function getUltimoIngresos() {
  "use cache";
  cacheTag("ultimos-ingresos");
  try {
    const fechaAyer = formatInTimeZone(
      subDays(new Date(), 1),
      "America/Havana",
      "yyyy-MM-dd",
    );

    const inicioAyerUTC = fromZonedTime(
      `${fechaAyer}T00:00:00`,
      "America/Havana",
    );

    const ultimosIngresos = await db
      .select({
        id: paciente.id,
        nombre: paciente.nombre,
        impresionDiagnostica: paciente.impresionDiagnostica,
        fechaCreacion: paciente.fechaCreacion,
      })
      .from(paciente)
      .where(gte(paciente.fechaCreacion, inicioAyerUTC))
      .orderBy(desc(paciente.fechaCreacion));

    return {
      data: ultimosIngresos,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: "Error al obtener los últimos ingresos",
    };
  }
}
