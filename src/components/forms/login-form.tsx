"use client";
import {
  Card,
  Input,
  TextField,
  Label,
  FieldError,
  Button,
  Form,
  Alert,
  Spinner,
} from "@heroui/react";
import Logo from "@/../public/logo.png";
import { login } from "@/modules/auth/actions/login";
import { Controller, useForm } from "react-hook-form";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/app/login/schema";
import { z } from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (dataForm: z.output<typeof loginSchema>) => {
    setLoading(true);
    const { error } = await login(dataForm);
    if (error) {
      setLoading(false);
      setError(true);
      setTimeout(() => setError(false), 3000);
    } else {
      setLoading(false);
      router.push("/");
    }
  };
  return (
    <Card variant="transparent" className="w-md space-y-6">
      <Card.Header className="gap-4 text-center">
        <div className="mx-auto flex size-28 items-center justify-center rounded-2xl">
          <Image
            src={Logo}
            className="rounded-4xl shadow"
            loading="eager"
            alt="Logo"
            width={100}
            height={100}
          />
        </div>
        <div className="space-y-1">
          <Card.Title className="text-2xl">Iniciar sesión</Card.Title>
        </div>
        {error && (
          <Alert status="danger">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Error al iniciar sesión</Alert.Title>
              <Alert.Description>
                Usuario o contraseña incorrectos
              </Alert.Description>
            </Alert.Content>
          </Alert>
        )}
      </Card.Header>
      <Card.Content>
        <Form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <Controller
            name="email"
            control={form.control}
            render={({ field, formState }) => (
              <TextField fullWidth isInvalid={!!formState.errors.email}>
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  disabled={loading}
                  type="email"
                  autoComplete="email"
                  placeholder="correo@ejemplo.com"
                />
                {formState.errors.email && (
                  <FieldError>{formState.errors.email.message}</FieldError>
                )}
              </TextField>
            )}
          />

          <Controller
            name="password"
            control={form.control}
            render={({ field, formState }) => (
              <TextField fullWidth isInvalid={!!formState.errors.password}>
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  disabled={loading}
                  type="password"
                  autoComplete="current-password"
                />
                {formState.errors.password && (
                  <FieldError>{formState.errors.password.message}</FieldError>
                )}
              </TextField>
            )}
          />

          <Button
            isPending={loading}
            isDisabled={loading}
            fullWidth
            type="submit"
          >
            {({ isPending }) => (
              <>
                {isPending && <Spinner color="current" size="sm" />}
                <span>{isPending ? "Ingresando..." : "Ingresar"}</span>
              </>
            )}
          </Button>
        </Form>
      </Card.Content>
    </Card>
  );
}
