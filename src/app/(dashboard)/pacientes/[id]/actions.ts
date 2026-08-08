"use server";

import { newNoteSchema } from "@/components/forms/schemas/new-note-schema";
import { pacientSchema } from "@/components/forms/schemas/pacient-schema";
import { db } from "@/db";
import { paciente } from "@/db/schema";
import { requireSession } from "@/lib/require-session";
import { z } from "better-auth";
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

export async function editarPaciente(
  id: string,
  input: z.output<typeof pacientSchema>,
) {
  await requireSession();

  const parsed = pacientSchema.safeParse(input);
  if (!parsed.success) {
    return { data: null, error: "Datos inválidos" };
  }

  try {
    await db
      .update(paciente)
      .set({
        ...parsed.data,
        fechaNacimiento: parsed.data.fechaNacimiento
          ? new Date(parsed.data.fechaNacimiento)
          : undefined,
      })
      .where(eq(paciente.id, id));

    updateTag("pacientes");
    updateTag(`paciente-${id}`);
    return { data: "Paciente actualizado exitosamente", error: null };
  } catch (e) {
    console.error(e);
    return { data: null, error: "Error al actualizar el paciente" };
  }
}

export async function agregarNota(
  id: string,
  input: z.output<typeof newNoteSchema>,
) {
  await requireSession();

  const parsed = newNoteSchema.safeParse(input);
  if (!parsed.success) {
    return { data: null, error: "Datos inválidos" };
  }

  try {
    await db
      .update(paciente)
      .set({ notas: parsed.data.nota })
      .where(eq(paciente.id, id));

    updateTag("pacientes");
    updateTag(`paciente-${id}`);
    return { data: "Nota agregada exitosamente", error: null };
  } catch (e) {
    console.error(e);
    return { data: null, error: "Error al agregar la nota" };
  }
}
