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
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { agregarNota } from "@/app/(dashboard)/pacientes/[id]/actions";
import { newNoteSchema } from "./schemas/new-note-schema";

export function NewNoteForm({
  setOpen,
  id,
  nota,
}: {
  setOpen: (open: boolean) => void;
  id: string;
  nota: string | null;
}) {
  const [loading, setLoading] = useState(false);
  const form = useForm({
    defaultValues: {
      nota: nota || "",
    },
    resolver: zodResolver(newNoteSchema),
  });

  const onSubmit = async (dataForm: z.output<typeof newNoteSchema>) => {
    setLoading(true);

    const promise = agregarNota(id, dataForm).then((res) => {
      if (res && res.error) throw new Error(res.error);
      return res?.data ?? "Nota agregada exitosamente.";
    });

    try {
      await toast.promise(promise, {
        loading: "Agregando nota...",
        success: (message) => message,
        error: (err) => (err as Error)?.message ?? "Error al agregar nota.",
      });

      setOpen(false);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <Controller
        name="nota"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.nota}>
            <Label htmlFor="nota" isRequired>
              Nota
            </Label>
            <Input
              id="nota"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={loading}
              placeholder="Nueva nota"
              variant="secondary"
            />
            {formState.errors.nota && (
              <FieldError>{formState.errors.nota.message}</FieldError>
            )}
          </TextField>
        )}
      />

      <Button isPending={loading} isDisabled={loading} fullWidth type="submit">
        {({ isPending }) => (
          <>
            {isPending && <Spinner color="current" size="sm" />}
            <span>{isPending ? "Guardando..." : "Guardar"}</span>
          </>
        )}
      </Button>
    </Form>
  );
}
