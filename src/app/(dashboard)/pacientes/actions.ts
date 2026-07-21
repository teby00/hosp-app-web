"use server";

import { pacientSchema } from "@/components/forms/schemas/pacient-schema";
import { db } from "@/db";
import { paciente } from "@/db/schema";
import { auth } from "@/lib/auth";
import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";

export async function addPaciente(data: z.output<typeof pacientSchema>) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session || !session.user.id) {
      throw new Error("Usuario no autenticado");
    }
    await db.insert(paciente).values({
      ...data,
      usuarioId: session?.user.id,
      fechaNacimiento: data.fechaNacimiento
        ? new Date(data.fechaNacimiento)
        : undefined,
    });
    updateTag("pacientes");
    updateTag("total-pacientes");
    updateTag("ultimos-ingresos");
    return {
      data: "Paciente agregado exitosamente.",
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: "Error al agregar paciente.",
    };
  }
}
