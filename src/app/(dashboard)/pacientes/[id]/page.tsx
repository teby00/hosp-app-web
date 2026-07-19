import { getPatientById } from "@/app/actions";
import { notFound } from "next/navigation";
import { PatientDetailClient } from "./patient-detail-client";
import { requireSession } from "@/lib/require-session";

export default async function PacienteDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  await requireSession();
  const { id } = await props.params;
  const patientData = await getPatientById(id);

  if (!patientData) notFound();

  return <PatientDetailClient patient={patientData} />;
}
