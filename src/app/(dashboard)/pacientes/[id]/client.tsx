"use client";

import { Button, Dropdown, Key, Label, toast } from "@heroui/react";
import { Bird, EllipsisVertical, Pencil } from "lucide-react";
import { altaPaciente } from "./actions";
import { useRouter } from "next/navigation";

export default function PacienteDetailClient({ id }: { id: string }) {
  const router = useRouter();
  const handleAction = async (action: Key) => {
    if (action === "alta") {
      const promise = altaPaciente(id).then(({ data, error }) => {
        if (error) throw new Error(error);
        return data;
      });

      try {
        await toast.promise(promise, {
          loading: "Cargando...",
          success: "Paciente dado de alta exitosamente",
          error: "Error al dar de alta el paciente",
        });
        router.push("/pacientes");
      } catch (e) {
        console.error(e);
      }
    }
  };
  return (
    <Dropdown>
      <Button aria-label="Menu" variant="outline" isIconOnly>
        <EllipsisVertical />
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu onAction={handleAction}>
          <Dropdown.Item id="editar">
            <Pencil className="size-4 shrink-0 text-muted" />
            <Label>Editar</Label>
          </Dropdown.Item>
          <Dropdown.Item id="alta">
            <Bird className="size-4 shrink-0 text-muted" />
            <Label>Alta</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
