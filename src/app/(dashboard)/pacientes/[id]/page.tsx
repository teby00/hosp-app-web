import { requireSession } from "@/lib/require-session";
import { getPacienteById } from "./services";
import { Button, Typography } from "@heroui/react";
import PacienteDetailClient from "./client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function PacienteDetail({
  params,
}: PageProps<"/pacientes/[id]">) {
  await requireSession();
  const id = (await params).id;
  const { data, error } = await getPacienteById(id);

  if (error) return null;
  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <Link href="/pacientes">
          <Button variant="outline" isIconOnly>
            <ArrowLeft className="size-4" />
          </Button>
        </Link>
        <PacienteDetailClient id={id} />
      </div>
      <div>
        <Typography type="h2">{data?.nombre}</Typography>
        <Typography type="h4">{data?.impresionDiagnostica}</Typography>
        <Typography type="body-sm" color="muted">
          {data?.historiaClinica}
        </Typography>
        <Typography type="body-sm" color="muted">
          Ubicación: {data?.ubicacion}
        </Typography>
        <Typography type="body-sm" color="muted">
          Notas: {data?.notas}
        </Typography>
      </div>
    </div>
  );
}
