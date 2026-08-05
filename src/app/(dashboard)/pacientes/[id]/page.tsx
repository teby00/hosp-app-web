import { requireSession } from "@/lib/require-session";
import { getPacienteById } from "./services";
import { Button, Separator, Typography } from "@heroui/react";
import PacienteDetailClient from "./client";
import Link from "next/link";
import { ArrowLeft, MessageSquarePlus } from "lucide-react";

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
        <div className="flex gap-2">
          <Button variant="outline" isIconOnly>
            <MessageSquarePlus className="size-4" />
          </Button>
          <PacienteDetailClient id={id} />
        </div>
      </div>
      <div>
        <Typography type="h2">{data?.nombre}</Typography>
        <Typography type="h4">ID: {data?.impresionDiagnostica}</Typography>
        <Typography type="body-sm" color="muted">
          {data?.historiaClinica}
        </Typography>
        <Separator className="my-4" />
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
