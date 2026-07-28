"use server";

import { cirugiaSchema } from "@/components/forms/schemas/cirugia-schema";
import { db } from "@/db";
import { cirugia, paciente } from "@/db/schema";
import { auth } from "@/lib/auth";
import { formatInTimeZone } from "date-fns-tz";
import { eq, isNull } from "drizzle-orm";
import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";

export async function getPacientesIngresados() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    const { success: canCreateCirugia } = await auth.api.userHasPermission({
      body: {
        userId: session?.user.id,
        permissions: {
          cirugia: ["create"],
          paciente: ["read"],
        },
      },
    });
    if (!canCreateCirugia) {
      throw new Error("No tienes permisos para acceder a esta página");
    }
    const res = await db
      .select({
        id: paciente.id,
        nombre: paciente.nombre,
        ubicacion: paciente.ubicacion,
      })
      .from(paciente)
      .where(isNull(paciente.fechaEliminacion));
    return { data: res, error: null };
  } catch (e) {
    console.error(e);
    return { data: [], error: "Error al obtener pacientes" };
  }
}

export async function addCirugia(data: z.output<typeof cirugiaSchema>) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session?.user) {
      throw new Error("No tienes permisos para realizar esta accion");
    }
    const { success: canCreateCirugia } = await auth.api.userHasPermission({
      body: {
        userId: session?.user.id,
        permissions: {
          cirugia: ["create"],
        },
      },
    });
    if (!canCreateCirugia) {
      throw new Error("No tienes permiso para realizar esta accion");
    }
    await db.insert(cirugia).values({
      pacienteId: data.pacienteId,
      fechaCirugia: data.fechaCirugia,
      turno: data.turno,
      notas: data.notas,
      usuarioId: session.user.id,
    });
    updateTag("cirugias");

    const hoy = formatInTimeZone(new Date(), "America/Havana", "yyyy-MM-dd");
    if (data.fechaCirugia === hoy) {
      updateTag("cirugias-programadas");
    }

    return { data: "Cirugia agregada exitosamente", error: null };
  } catch (e) {
    console.error(e);
    return { data: [], error: "Error al agregar la cirugía" };
  }
}

export async function updateCirugia(
  data: z.output<typeof cirugiaSchema>,
  id: string,
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session?.user) {
      throw new Error("No tienes permisos para realizar esta accion");
    }
    const { success: canUpdateCirugia } = await auth.api.userHasPermission({
      body: {
        userId: session?.user.id,
        permissions: {
          cirugia: ["update"],
        },
      },
    });
    if (!canUpdateCirugia) {
      throw new Error("No tienes permiso para realizar esta accion");
    }

    const [cirugiaExistente] = await db
      .select({ fechaCirugia: cirugia.fechaCirugia })
      .from(cirugia)
      .where(eq(cirugia.id, id));

    await db
      .update(cirugia)
      .set({
        pacienteId: data.pacienteId,
        fechaCirugia: data.fechaCirugia,
        turno: data.turno,
        notas: data.notas,
        usuarioId: session.user.id,
      })
      .where(eq(cirugia.id, id));

    updateTag("cirugias");
    updateTag("pacientes");

    const hoy = formatInTimeZone(new Date(), "America/Havana", "yyyy-MM-dd");
    const eraHoy = cirugiaExistente?.fechaCirugia === hoy;
    const esHoy = data.fechaCirugia === hoy;
    if (eraHoy || esHoy) {
      updateTag("cirugias-programadas");
    }

    return { data: "Cirugia actualizada exitosamente", error: null };
  } catch (e) {
    console.error(e);
    return { data: [], error: "Error al actualizar la cirugía" };
  }
}
