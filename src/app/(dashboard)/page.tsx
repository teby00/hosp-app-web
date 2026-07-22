import { Users, LucideIcon, Slice } from "lucide-react";
import { requireSession } from "@/lib/require-session";
import { Card, Skeleton, Typography } from "@heroui/react";
import { getCirugiasProgramadas, getTotalPacientes } from "./services";
import { Suspense } from "react";

import Link from "next/link";
import { UltimosIngresos } from "@/components/stats/ultimos-ingresos";

export default async function DashboardPage() {
  await requireSession();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Inicio</h1>

      <div className="grid gap-4 grid-cols-2">
        <Suspense fallback={<Skeleton className="w-full h-full rounded-2xl" />}>
          <CardTotalPacientes />
        </Suspense>
        <Suspense fallback={<Skeleton className="w-full h-full rounded-2xl" />}>
          <CardTCirugiasProgramadas />
        </Suspense>
      </div>

      <div className="flex justify-between items-center">
        <Typography type="h4">Últimos ingresos</Typography>
        <Link href="/pacientes" className="cursor-pointer">
          <Typography type="body-sm" color="muted" className="hover:underline">
            ver todo
          </Typography>
        </Link>
      </div>
      <Suspense fallback={<Skeleton className="w-full h-40 rounded-3xl" />}>
        <UltimosIngresos />
      </Suspense>
    </div>
  );
}

async function CardTotalPacientes() {
  const { data, error } = await getTotalPacientes();
  if (error || data === null) {
    return (
      <Card>
        <Card.Header className="flex flex-row items-center justify-between gap-2">
          <Card.Title>{error}</Card.Title>
        </Card.Header>
      </Card>
    );
  }
  return <CardInicio title="Total de pacientes" icon={Users} data={data} />;
}

async function CardTCirugiasProgramadas() {
  const { data, error } = await getCirugiasProgramadas();

  if (error || data === null) {
    return (
      <Card>
        <Card.Header className="flex flex-row items-center justify-between gap-2">
          <Card.Title>{error}</Card.Title>
        </Card.Header>
      </Card>
    );
  }

  return <CardInicio title="Cirugías programadas" icon={Slice} data={data} />;
}

function CardInicio({
  title,
  icon: Icon,
  data,
}: {
  title: string;
  icon: LucideIcon;
  data: number;
}) {
  return (
    <Card>
      <Card.Header className="flex flex-row items-center justify-between gap-2">
        <div className="p-2 bg-accent/20 rounded-2xl">
          <Icon className="size-6 text-accent" />
        </div>
        <span>{title}</span>
      </Card.Header>
      <Card.Content>
        <p className="text-2xl font-bold">{data}</p>
      </Card.Content>
    </Card>
  );
}
