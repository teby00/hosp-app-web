"use client";
import {
  Button,
  DatePicker,
  DateField,
  Calendar,
  FieldError,
  Form,
  Input,
  Label,
  Spinner,
  TextField,
  toast,
  TextArea,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { pacientSchema } from "./schemas/pacient-schema";
import { parseDate, type CalendarDate } from "@internationalized/date";
import { addPaciente } from "@/app/(dashboard)/pacientes/actions";
import { PacienteConProximaCirugia } from "@/app/(dashboard)/pacientes/[id]/services";
import { editarPaciente } from "@/app/(dashboard)/pacientes/[id]/actions";

export function PatientForm({
  setOpen,
  paciente,
}: {
  setOpen: (open: boolean) => void;
  paciente?: PacienteConProximaCirugia;
}) {
  const [loading, setLoading] = useState(false);
  const form = useForm({
    defaultValues: {
      nombre: paciente?.nombre ?? "",
      impresionDiagnostica: paciente?.impresionDiagnostica ?? "",
      ubicacion: paciente?.ubicacion ?? undefined,
      notas: paciente?.notas ?? undefined,
    },
    resolver: zodResolver(pacientSchema),
  });

  const onSubmit = async (dataForm: z.output<typeof pacientSchema>) => {
    setLoading(true);

    const promise = paciente
      ? editarPaciente(paciente.id, dataForm).then((res) => {
          if (res && res.error) throw new Error(res.error);
          return res?.data ?? "Paciente agregado exitosamente.";
        })
      : addPaciente(dataForm).then((res) => {
          if (res && res.error) throw new Error(res.error);
          return res?.data ?? "Paciente agregado exitosamente.";
        });

    try {
      await toast.promise(promise, {
        loading: "Agregando paciente...",
        success: (message) => message,
        error: (err) => (err as Error)?.message ?? "Error al agregar paciente.",
      });

      setOpen(false);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <Controller
        name="nombre"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.nombre}>
            <Label htmlFor="nombre" isRequired>
              Nombre
            </Label>
            <Input
              id="nombre"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={loading}
              autoComplete="name"
              placeholder="Nombre completo"
              variant="secondary"
            />
            {formState.errors.nombre && (
              <FieldError>{formState.errors.nombre.message}</FieldError>
            )}
          </TextField>
        )}
      />

      <Controller
        name="impresionDiagnostica"
        control={form.control}
        render={({ field, formState }) => (
          <TextField
            fullWidth
            isInvalid={!!formState.errors.impresionDiagnostica}
          >
            <Label htmlFor="impresionDiagnostica" isRequired>
              Impresión Diagnóstica
            </Label>
            <Input
              id="impresionDiagnostica"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={loading}
              variant="secondary"
            />
            {formState.errors.impresionDiagnostica && (
              <FieldError>
                {formState.errors.impresionDiagnostica.message}
              </FieldError>
            )}
          </TextField>
        )}
      />

      <Controller
        name="ubicacion"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.ubicacion}>
            <Label htmlFor="ubicacion">Ubicación</Label>
            <Input
              id="ubicacion"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={loading}
              variant="secondary"
            />
            {formState.errors.ubicacion && (
              <FieldError>{formState.errors.ubicacion.message}</FieldError>
            )}
          </TextField>
        )}
      />

      <Controller
        name="notas"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.notas}>
            <Label htmlFor="notas">Notas</Label>
            <TextArea
              id="notas"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={loading}
              variant="secondary"
            />
            {formState.errors.notas && (
              <FieldError>{formState.errors.notas.message}</FieldError>
            )}
          </TextField>
        )}
      />

      <Controller
        name="fechaNacimiento"
        control={form.control}
        render={({ field, formState }) => (
          <DatePicker
            className="w-full"
            name="fechaCirugia"
            value={field.value ? parseDate(field.value) : null}
            onChange={(dateValue: CalendarDate | null) =>
              field.onChange(dateValue ? dateValue.toString() : undefined)
            }
            onBlur={field.onBlur}
            isDisabled={loading}
          >
            <Label>Fecha de nacimiento</Label>
            <DateField.Group fullWidth variant="secondary">
              {formState.errors.fechaNacimiento && (
                <FieldError>
                  {formState.errors.fechaNacimiento.message}
                </FieldError>
              )}
              <DateField.Input>
                {(segment) => <DateField.Segment segment={segment} />}
              </DateField.Input>
              <DateField.Suffix>
                <DatePicker.Trigger>
                  <DatePicker.TriggerIndicator />
                </DatePicker.Trigger>
              </DateField.Suffix>
            </DateField.Group>
            <DatePicker.Popover>
              <Calendar aria-label="Event date">
                <Calendar.Header>
                  <Calendar.YearPickerTrigger>
                    <Calendar.YearPickerTriggerHeading />
                    <Calendar.YearPickerTriggerIndicator />
                  </Calendar.YearPickerTrigger>
                  <Calendar.NavButton slot="previous" />
                  <Calendar.NavButton slot="next" />
                </Calendar.Header>
                <Calendar.Grid>
                  <Calendar.GridHeader>
                    {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
                  </Calendar.GridHeader>
                  <Calendar.GridBody>
                    {(date) => <Calendar.Cell date={date} />}
                  </Calendar.GridBody>
                </Calendar.Grid>
                <Calendar.YearPickerGrid>
                  <Calendar.YearPickerGridBody>
                    {({ year }) => <Calendar.YearPickerCell year={year} />}
                  </Calendar.YearPickerGridBody>
                </Calendar.YearPickerGrid>
              </Calendar>
            </DatePicker.Popover>
          </DatePicker>
        )}
      />

      <Button isPending={loading} isDisabled={loading} fullWidth type="submit">
        {({ isPending }) => (
          <>
            {isPending && <Spinner color="current" size="sm" />}
            <span>{isPending ? "Ingresando..." : "Ingresar"}</span>
          </>
        )}
      </Button>
    </Form>
  );
}
