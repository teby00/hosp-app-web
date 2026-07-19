"use server";

import { db } from "@/db";
import { patient, surgery, auditLog } from "@/db/schema";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { cacheTag } from "next/cache";

async function getUserId() {
  const { data } = await auth.api.getSession({ headers: await headers() });
  if (!data?.user?.id) throw new Error("No autorizado");
  return data.user.id;
}

const patientSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  age: z.string().min(1, "La edad es requerida"),
  address: z.string().min(1, "La dirección es requerida"),
  diagnosisImpression: z
    .string()
    .min(1, "La impresión diagnóstica es requerida"),
  notes: z.string().default(""),
});

export async function createPatient(formData: FormData) {
  const userId = await getUserId();
  const raw = Object.fromEntries(formData);
  const parsed = patientSchema.parse(raw);

  const [newPatient] = await db
    .insert(patient)
    .values({ ...parsed, createdById: userId })
    .returning();

  await db.insert(auditLog).values({
    entityType: "patient",
    entityId: newPatient.id,
    action: "create",
    changes: { new: newPatient },
    userId,
  });

  return newPatient;
}

export async function updatePatient(id: string, formData: FormData) {
  const userId = await getUserId();
  const raw = Object.fromEntries(formData);
  const parsed = patientSchema.partial().parse(raw);

  const old = await db.query.patient.findFirst({ where: eq(patient.id, id) });
  if (!old) throw new Error("Paciente no encontrado");

  const [updated] = await db
    .update(patient)
    .set({ ...parsed, updatedAt: new Date() })
    .where(eq(patient.id, id))
    .returning();

  await db.insert(auditLog).values({
    entityType: "patient",
    entityId: id,
    action: "update",
    changes: { old, new: updated },
    userId,
  });

  return updated;
}

export async function deletePatient(id: string) {
  const userId = await getUserId();

  const old = await db.query.patient.findFirst({ where: eq(patient.id, id) });
  if (!old) throw new Error("Paciente no encontrado");

  await db.delete(surgery).where(eq(surgery.patientId, id));
  await db.delete(patient).where(eq(patient.id, id));

  await db.insert(auditLog).values({
    entityType: "patient",
    entityId: id,
    action: "delete",
    changes: { old },
    userId,
  });
}

export async function getPatientById(id: string) {
  return db.query.patient.findFirst({
    where: eq(patient.id, id),
    with: {
      createdBy: true,
      surgeries: { orderBy: (s, { desc }) => [desc(s.surgeryDate)] },
    },
  });
}

const surgerySchema = z.object({
  patientId: z.string().min(1),
  surgeryDate: z.string().min(1),
  type: z.string().min(1, "El tipo es requerido"),
  surgeon: z.string().min(1, "El cirujano es requerido"),
  notes: z.string().default(""),
});

export async function createSurgery(formData: FormData) {
  const userId = await getUserId();
  const raw = Object.fromEntries(formData);
  const parsed = surgerySchema.parse(raw);

  const [newSurgery] = await db
    .insert(surgery)
    .values({
      ...parsed,
      surgeryDate: new Date(parsed.surgeryDate),
      createdById: userId,
    })
    .returning();

  await db.insert(auditLog).values({
    entityType: "surgery",
    entityId: newSurgery.id,
    action: "create",
    changes: { new: newSurgery },
    userId,
  });

  return newSurgery;
}

export async function updateSurgery(id: string, formData: FormData) {
  const userId = await getUserId();
  const raw = Object.fromEntries(formData);
  const parsed = surgerySchema.partial().parse(raw);

  const old = await db.query.surgery.findFirst({ where: eq(surgery.id, id) });
  if (!old) throw new Error("Cirugía no encontrada");

  const updateData: Record<string, unknown> = {
    ...parsed,
    updatedAt: new Date(),
  };
  if (parsed.surgeryDate) updateData.surgeryDate = new Date(parsed.surgeryDate);

  const [updated] = await db
    .update(surgery)
    .set(updateData)
    .where(eq(surgery.id, id))
    .returning();

  await db.insert(auditLog).values({
    entityType: "surgery",
    entityId: id,
    action: "update",
    changes: { old, new: updated },
    userId,
  });

  return updated;
}

export async function deleteSurgery(id: string) {
  const userId = await getUserId();
  const old = await db.query.surgery.findFirst({ where: eq(surgery.id, id) });
  if (!old) throw new Error("Cirugía no encontrada");

  await db.delete(surgery).where(eq(surgery.id, id));

  await db.insert(auditLog).values({
    entityType: "surgery",
    entityId: id,
    action: "delete",
    changes: { old },
    userId,
  });
}

export async function getPatients(search?: string) {
  "use cache";
  cacheTag("patients");
  if (search) {
    return db.query.patient.findMany({
      where: (p, { ilike, or }) =>
        or(
          ilike(p.name, `%${search}%`),
          ilike(p.diagnosisImpression, `%${search}%`),
        ),
      orderBy: (p, { desc }) => [desc(p.createdAt)],
      with: { createdBy: true },
    });
  }
  return db.query.patient.findMany({
    orderBy: (p, { desc }) => [desc(p.createdAt)],
    with: { createdBy: true },
  });
}
