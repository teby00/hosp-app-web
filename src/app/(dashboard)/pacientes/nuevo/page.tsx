import { PatientForm } from "../patient-form";
import { requireSession } from "@/lib/require-session";

export default async function NuevoPacientePage() {
  await requireSession();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Nuevo paciente</h1>
      <PatientForm />
    </div>
  );
}
