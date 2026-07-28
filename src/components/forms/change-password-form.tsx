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
import { Dispatch, SetStateAction, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { changePasswordSchema } from "./schemas/change-password-schema";
import { changePassword } from "@/app/(dashboard)/ajustes/actions";

export function ChangePasswordForm({
  setOpen,
}: {
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const [loading, setLoading] = useState(false);

  const form = useForm({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = async (dataForm: z.output<typeof changePasswordSchema>) => {
    setLoading(true);

    const promise = changePassword(dataForm).then((res) => {
      if (res && res.error) throw new Error(res.error);
      return res?.data;
    });

    try {
      toast.promise(promise, {
        loading: "Guardando cambios...",
        success: (message) => message,
        error: (err) => (err as Error)?.message,
      });

      setOpen(false);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <Controller
        name="currentPassword"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.currentPassword}>
            <Label htmlFor="currentPassword" isRequired>
              Contraseña actual
            </Label>
            <Input
              id="currentPassword"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={loading}
              variant="secondary"
              type="password"
            />
            {formState.errors.currentPassword && (
              <FieldError>
                {formState.errors.currentPassword.message}
              </FieldError>
            )}
          </TextField>
        )}
      />

      <Controller
        name="newPassword"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.newPassword}>
            <Label htmlFor="newPassword" isRequired>
              Nueva contraseña
            </Label>

            <Input
              id="newPassword"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              type="password"
              variant="secondary"
            />

            {formState.errors.newPassword && (
              <FieldError>{formState.errors.newPassword.message}</FieldError>
            )}
          </TextField>
        )}
      />

      <Controller
        name="confirmPassword"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.confirmPassword}>
            <Label htmlFor="confirmPassword" isRequired>
              Confirmar contraseña
            </Label>

            <Input
              id="confirmPassword"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              type="password"
              variant="secondary"
            />

            {formState.errors.confirmPassword && (
              <FieldError>
                {formState.errors.confirmPassword.message}
              </FieldError>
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
