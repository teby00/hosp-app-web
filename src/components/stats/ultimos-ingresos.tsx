import { getUltimoIngresos } from "@/app/(dashboard)/services";
import {
  Card,
  Description,
  Separator,
  Surface,
  Typography,
} from "@heroui/react";
import { formatDistanceToNowStrict } from "date-fns";
import { es } from "date-fns/locale";
import { CircleCheck } from "lucide-react";
import { Fragment } from "react/jsx-runtime";

export async function UltimosIngresos() {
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
        <CircleCheck className="size-8 text-accent" />
        <Typography type="body-sm" className="mt-2">
          Sin nuevos ingresos
        </Typography>
        <Typography type="body-xs" color="muted">
          Cuando existan nuevos ingresos, aparecerán aquí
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
