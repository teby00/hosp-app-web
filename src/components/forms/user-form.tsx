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
  InputGroup,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dispatch, SetStateAction, useCallback, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { userSchema } from "./schemas/user-schema";
import { AtSign, Check, X } from "lucide-react";
import {
  addUser,
  updateUser,
} from "@/app/(dashboard)/ajustes/usuarios/actions";
import { authClient } from "@/lib/auth-client";

type UsernameStatus = "idle" | "checking" | "available" | "taken";

export function UserForm({
  setOpen,
  usuario,
}: {
  setOpen: Dispatch<SetStateAction<boolean>>;
  usuario?: { id: string; name: string; username: string };
}) {
  const [loading, setLoading] = useState(false);
  const [usernameStatus, setUsernameStatus] = useState<UsernameStatus>("idle");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const form = useForm({
    defaultValues: {
      name: usuario?.name || "",
      username: usuario?.username || "",
    },
    resolver: zodResolver(userSchema),
  });

  const scheduleUsernameCheck = useCallback(
    (value: string) => {
      if (debounceRef.current) clearTimeout(debounceRef.current);

      setUsernameStatus("idle");
      if (form.formState.errors.username?.type === "manual") {
        form.clearErrors("username");
      }

      if (usuario && value === usuario?.username) {
        setUsernameStatus("idle");
        return;
      }

      debounceRef.current = setTimeout(async () => {
        const isValid = await form.trigger("username");
        if (!isValid) return;

        setUsernameStatus("checking");
        const { data, error } = await authClient.isUsernameAvailable({
          username: value,
        });

        if (error) {
          setUsernameStatus("idle");
          return;
        }

        if (data?.available) {
          setUsernameStatus("available");
        } else {
          setUsernameStatus("taken");
          form.setError("username", {
            type: "manual",
            message: "Ese usuario ya está en uso.",
          });
        }
      }, 500);
    },
    [form, usuario],
  );

  const onSubmit = async (dataForm: z.output<typeof userSchema>) => {
    setLoading(true);

    const promise = usuario
      ? updateUser(dataForm, usuario.id).then((res) => {
          if (res && res.error) throw new Error(res.error);
          return res?.data;
        })
      : addUser(dataForm).then((res) => {
          if (res && res.error) throw new Error(res.error);
          return res?.data;
        });

    try {
      await toast.promise(promise, {
        loading: usuario ? "Guardando cambios..." : "Agregando usuario...",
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
        name="name"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.name}>
            <Label htmlFor="name" isRequired>
              Nombre
            </Label>
            <Input
              id="name"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={loading}
              autoComplete="name"
              placeholder="Nombre completo"
              variant="secondary"
            />
            {formState.errors.name && (
              <FieldError>{formState.errors.name.message}</FieldError>
            )}
          </TextField>
        )}
      />

      <Controller
        name="username"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.username}>
            <Label htmlFor="username" isRequired>
              Usuario
            </Label>
            <InputGroup variant="secondary">
              <InputGroup.Prefix>
                <AtSign className="size-4" />
              </InputGroup.Prefix>
              <InputGroup.Input
                id="username"
                value={field.value}
                onChange={(e) => {
                  field.onChange(e);
                  scheduleUsernameCheck(e.target.value);
                }}
                onBlur={field.onBlur}
                disabled={loading}
              />
              <InputGroup.Suffix>
                {usernameStatus === "checking" && <Spinner size="sm" />}
                {usernameStatus === "available" && (
                  <Check className="size-4 text-success" />
                )}
                {usernameStatus === "taken" && (
                  <X className="size-4 text-danger" />
                )}
              </InputGroup.Suffix>
            </InputGroup>
            {formState.errors.username ? (
              <FieldError>{formState.errors.username.message}</FieldError>
            ) : usernameStatus === "taken" ? (
              <FieldError>Ese usuario ya está en uso.</FieldError>
            ) : null}
          </TextField>
        )}
      />

      <Button
        isPending={loading}
        isDisabled={loading || usernameStatus === "taken"}
        fullWidth
        type="submit"
      >
        {({ isPending }) => (
          <>
            {isPending && <Spinner color="current" size="sm" />}
            <span>
              {isPending
                ? usuario
                  ? "Guardando..."
                  : "Agregando..."
                : usuario
                  ? "Guardar cambios"
                  : "Agregar"}
            </span>
          </>
        )}
      </Button>
    </Form>
  );
}
