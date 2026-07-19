import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PatientPreview {
  id: string;
  name: string;
  diagnosisImpression: string;
  createdAt: Date;
  createdBy: { name: string } | null;
}

export function PatientListPreview({
  patients,
}: {
  patients: PatientPreview[];
}) {
  if (patients.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No hay pacientes ingresados aún.
      </p>
    );
  }

  return (
    <ul className="divide-y">
      {patients.map((p) => (
        <li
          key={p.id}
          className="flex items-center justify-between py-2"
        >
          <div>
            <p className="text-sm font-medium">{p.name}</p>
            <p className="text-xs text-muted-foreground">
              {p.diagnosisImpression}
            </p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/pacientes/${p.id}`}>Ver</Link>
          </Button>
        </li>
      ))}
    </ul>
  );
}
