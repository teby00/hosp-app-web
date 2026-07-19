import { auth } from "@/lib/auth";
import { db } from "./index";
import { paciente, cirugia } from "./schema";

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
        fechaNacimiento: new Date("1978-03-14"),
        direccion: "Av. Siempre Viva 123",
        historiaClinica: "04521",
        impresionDiagnostica: "Fractura de tibia y peroné derecho",
        notas: "Pendiente de reducción quirúrgica. TAC solicitado.",
        usuarioId: res.user.id,
      },
      {
        nombre: "María López",
        fechaNacimiento: new Date("1991-07-22"),
        direccion: "Calle Falsa 456",
        historiaClinica: "00932",
        impresionDiagnostica: "Fractura de cadera izquierda",
        notas: "Paciente adulta mayor, valorar riesgo quirúrgico",
        usuarioId: res.user.id,
      },
      {
        nombre: "Carlos Sánchez",
        fechaNacimiento: new Date("1959-11-05"),
        direccion: "Av. Central 789",
        historiaClinica: "17640",
        impresionDiagnostica: "Ruptura de tendón de Aquiles",
        notas: "Requiere valoración por fisiatría posterior a cirugía",
        usuarioId: res.user.id,
      },
    ])
    .returning();

  await db.insert(cirugia).values([
    {
      pacienteId: pacientes[0].id,
      fechaCirugia: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      tipo: "Osteosíntesis con placa y tornillos",
      notas: "Cirugía programada, requiere ayuno de 8 horas",
      usuarioId: res.user.id,
    },
    {
      pacienteId: pacientes[1].id,
      fechaCirugia: new Date(Date.now() + 5 * 60 * 60 * 1000),
      tipo: "Artroplastia de cadera",
      notas: "Paciente con dolor agudo, prioridad alta",
      usuarioId: res.user.id,
    },
    {
      pacienteId: pacientes[2].id,
      fechaCirugia: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      tipo: "Reparación quirúrgica de tendón",
      notas: "Cirugía electiva",
      usuarioId: res.user.id,
    },
  ]);

  console.log("Seed complete!");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
