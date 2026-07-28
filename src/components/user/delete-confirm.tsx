"use client";
import { deleteUser } from "@/app/(dashboard)/ajustes/usuarios/actions";
import { type Usuario } from "@/app/(dashboard)/ajustes/usuarios/types";
import { Button, Spinner, Typography, WarningIcon, toast } from "@heroui/react";
import { useState } from "react";

export function DeleteConfirm({
  activeUser,
  onBack,
  onClose,
}: {
  activeUser: Usuario;
  onBack: () => void;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    setLoading(true);
    try {
      const { error } = await deleteUser(activeUser.id);
      if (error) {
        toast.danger(error);
        return;
      } else {
        toast.success("Usuario eliminado exitosamente");
      }
      onClose();
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col justify-center items-center mt-6">
      <div className="bg-danger-soft p-4 rounded-full">
        <WarningIcon className="size-16 text-danger" />
      </div>
      <Typography type="h4">Eliminar usuario</Typography>
      <p>
        ¿Seguro que desea eliminar a <strong>{activeUser.name}</strong>?
      </p>
      <div className="flex w-full gap-2 mt-10">
        <Button className="w-full" variant="outline" onClick={onBack}>
          Cancelar
        </Button>
        <Button
          className="w-full"
          variant="danger"
          isDisabled={loading}
          isPending={loading}
          onClick={handleDelete}
        >
          {({ isPending }) => (
            <>
              {isPending && <Spinner color="current" size="sm" />}
              <span>{isPending ? "Eliminando..." : "Eliminar"}</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
