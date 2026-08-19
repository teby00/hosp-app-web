"use client";
import {
  Button,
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
      edad: paciente?.edad ?? undefined,
      historiaClinica: paciente?.historiaClinica ?? undefined,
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
        name="edad"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.edad}>
            <Label htmlFor="edad">Edad</Label>
            <Input
              id="edad"
              value={field.value}
              onChange={(e) => {
                const raw = e.target.value;
                field.onChange(raw === "" ? undefined : Number(raw));
              }}
              onBlur={field.onBlur}
              disabled={loading}
              variant="secondary"
            />
            {formState.errors.edad && (
              <FieldError>{formState.errors.edad.message}</FieldError>
            )}
          </TextField>
        )}
      />

      <Controller
        name="historiaClinica"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.historiaClinica}>
            <Label htmlFor="historiaClinica">Historia clínica</Label>
            <Input
              id="historiaClinica"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={loading}
              variant="secondary"
            />
            {formState.errors.historiaClinica && (
              <FieldError>
                {formState.errors.historiaClinica.message}
              </FieldError>
            )}
          </TextField>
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
