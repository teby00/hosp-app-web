"use client";
import { resetPassword } from "@/app/(dashboard)/ajustes/usuarios/actions";
import { type Usuario } from "@/app/(dashboard)/ajustes/usuarios/types";
import { Button, Spinner, Typography, WarningIcon, toast } from "@heroui/react";
import { useState } from "react";

export function ResetPasswordConfirm({
  activeUser,
  onBack,
  onClose,
}: {
  activeUser: Usuario;
  onBack: () => void;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const handleReset = async () => {
    setLoading(true);
    try {
      const { error } = await resetPassword(activeUser);
      if (error) {
        toast.danger(error);
        return;
      }
      toast.success("Contraseña restablecida exitosamente");
      onClose();
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col justify-center items-center mt-6">
      <div className="bg-warning-soft p-4 rounded-full">
        <WarningIcon className="size-16 text-warning" />
      </div>
      <Typography type="h4">Restablecer contraseña?</Typography>
      <Typography type="body-sm" color="muted" align="center">
        Se restablecerá con el valor del nombre de usuario,{" "}
        <strong>recuerde cambiarla</strong>!
      </Typography>
      <div className="flex w-full gap-2 mt-10">
        <Button className="w-full" variant="outline" onClick={onBack}>
          Cancelar
        </Button>
        <Button
          className="w-full bg-warning hover:bg-warning-hover focus:bg-warning-focus"
          isDisabled={loading}
          isPending={loading}
          onClick={handleReset}
        >
          {({ isPending }) => (
            <>
              {isPending && <Spinner color="current" size="sm" />}
              <span>{isPending ? "Restableciendo..." : "Restablecer"}</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
