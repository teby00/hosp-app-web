import { Users, LucideIcon, Slice, CircleCheck } from "lucide-react";
import { requireSession } from "@/lib/require-session";
import {
  Card,
  Description,
  Separator,
  Skeleton,
  Surface,
  Typography,
} from "@heroui/react";
import {
  getCirugiasProgramadas,
  getTotalPacientes,
  getUltimoIngresos,
} from "./services";
import { Fragment, Suspense } from "react";
import { formatDistanceToNowStrict } from "date-fns";
import { es } from "date-fns/locale";
import Link from "next/link";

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
      <UltimosIngresos />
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

async function UltimosIngresos() {
  const { data, error } = await getUltimoIngresos();
  if (error || data === null) {
    return (
      <Card>
        <Card.Header className="flex flex-row items-center justify-between gap-2">
          <Card.Title>{error}</Card.Title>
        </Card.Header>
      </Card>
    );
  }

  if (data.length === 0) {
    return (
      <Surface className="rounded-3xl p-4 flex flex-col items-center justify-center">
        <CircleCheck className="size-8" />
        <Typography type="body-sm" className="mt-2">
          Sin nuevos ingresos
        </Typography>
        <Typography type="body-xs" color="muted">
          Cuando existan nuevos ingresos, aparecerá aquí
        </Typography>
      </Surface>
    );
  }
  return (
    <Surface className="rounded-3xl p-4">
      {data.map((i, index, row) => (
        <Fragment key={i.id}>
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="font-semibold line-clamp-1">
                {i.impresionDiagnostica}
              </span>
              <Description>{i.nombre}</Description>
            </div>
            <Description>
              {formatDistanceToNowStrict(i.fechaCreacion, {
                addSuffix: true,
                locale: es,
              })}
            </Description>
          </div>
          {index !== row.length - 1 && (
            <Separator orientation="horizontal" className="my-3" />
          )}
        </Fragment>
      ))}
    </Surface>
  );
}
