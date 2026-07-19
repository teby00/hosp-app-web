import { getPatients } from "@/app/(dashboard)/pacientes/services";
import { PatientListClient } from "./patient-list-client";
import { requireSession } from "@/lib/require-session";
import { Chip } from "@heroui/react";
import { Suspense } from "react";
import { Frame, FrameFooter, FramePanel } from "@/components/ui/frame";
import { Calendar, Dot } from "lucide-react";

export default async function PacientesPage() {
  await requireSession();
  const { data, error } = await getPatients();

  if (!data || error) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Pacientes</h1>
        <Suspense>
          <PatientListClient patients={data} />
        </Suspense>
      </div>
      {data.map((p) => (
        <Frame key={p.id}>
          <FramePanel>
            <Chip color="accent" className="-ml-1 mb-1">
              <Dot className="size-4" />
              <Chip.Label>{p.notas}</Chip.Label>
            </Chip>
            <p>{p.impresionDiagnostica}</p>
            <p className="text-xs text-muted">{p.nombre}</p>
          </FramePanel>
          <FrameFooter className="py-2 px-4 flex items-center justify-between">
            <p className="text-sm">K-2</p>
            <Chip color="success">
              <Calendar className="size-4" />
              <Chip.Label>Completed</Chip.Label>
            </Chip>
          </FrameFooter>
        </Frame>
      ))}
    </div>
  );
}
