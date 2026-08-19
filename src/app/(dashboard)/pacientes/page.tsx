import { getPatients } from "@/app/(dashboard)/pacientes/services";
import { PatientListClient } from "./patient-list-client";
import { requireSession } from "@/lib/require-session";
import { Chip } from "@heroui/react";
import { Suspense } from "react";
import { Frame, FrameFooter, FramePanel } from "@/components/ui/frame";
import { BedDouble, Calendar, CircleAlert, Dot } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import Link from "next/link";

export default async function PacientesPage() {
  await requireSession();
  const { data, error } = await getPatients();

  if (!data || error) {
    return null;
  }

  return (
    <div className="flex flex-col space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Pacientes</h1>
        <Suspense>
          <PatientListClient />
        </Suspense>
      </div>
      {data.map((p) => (
        <Link href={`/pacientes/${p.id}`} key={p.id}>
          <Frame>
            <FramePanel>
              {p.notas && (
                <Chip color="accent" className="-ml-1 mb-1">
                  <Chip.Label>{p.notas}</Chip.Label>
                </Chip>
              )}
              <p>{p.impresionDiagnostica}</p>
              <p className="text-xs text-muted">{p.nombre}</p>
            </FramePanel>
            <FrameFooter className="py-2 px-4 flex items-center justify-between">
              <Chip color={p.ubicacion ? "accent" : "danger"} variant="soft">
                <BedDouble className="size-4" />
                {p.ubicacion ? (
                  <Chip.Label>{p.ubicacion}</Chip.Label>
                ) : (
                  <CircleAlert className="size-4" />
                )}
              </Chip>
              {p.fechaCirugia && (
                <Chip color="success" variant="soft">
                  <Calendar className="size-4" />
                  {p.fechaCirugia && (
                    <Chip.Label>
                      {format(p.fechaCirugia, "dd/MM/yyyy", { locale: es })}
                    </Chip.Label>
                  )}
                </Chip>
              )}
            </FrameFooter>
          </Frame>
        </Link>
      ))}
    </div>
  );
}
