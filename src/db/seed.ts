import { auth } from "@/lib/auth";
import { db } from "./index";
import { paciente } from "./schema";

async function main() {
  console.log("Seeding database...");

  const res = await auth.api.signUpEmail({
    body: {
      name: "Esteban",
      email: "admin@hospital.com",
      password: "12345678",
    },
  });

  const pacientes = await db
    .insert(paciente)
    .values([
      {
        nombre: "Juan Pérez",
        direccion: "Av. Siempre Viva 123",
        historiaClinica: "04521",
        impresionDiagnostica: "Fractura de tibia y peroné derecho",
        notas: "Pendiente de reducción quirúrgica. TAC solicitado.",
        usuarioId: res.user.id,
      },
      {
        nombre: "María López",
        direccion: "Calle Falsa 456",
        historiaClinica: "00932",
        impresionDiagnostica: "Fractura de cadera izquierda",
        notas: "Paciente adulta mayor, valorar riesgo quirúrgico",
        usuarioId: res.user.id,
      },
      {
        nombre: "Carlos Sánchez",
        direccion: "Av. Central 789",
        historiaClinica: "17640",
        impresionDiagnostica: "Ruptura de tendón de Aquiles",
        notas: "Requiere valoración por fisiatría posterior a cirugía",
        usuarioId: res.user.id,
      },
    ])
    .returning();

  console.log("Seed complete!");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
