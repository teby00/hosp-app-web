"use client";

import { Button, Drawer, Dropdown, Key, Label, toast } from "@heroui/react";
import {
  Bird,
  EllipsisVertical,
  MessageSquarePlus,
  Pencil,
} from "lucide-react";
import { altaPaciente } from "./actions";
import { useRouter } from "next/navigation";
import { useReducer } from "react";
import { PatientForm } from "@/components/forms/patient-form";
import { PacienteConProximaCirugia } from "./services";
import { NewNoteForm } from "@/components/forms/new-note-form";

type DrawerState = { mode: "closed" } | { mode: "edit" } | { mode: "note" };

type DrawerAction =
  | { type: "OPEN_EDIT" }
  | { type: "OPEN_NOTE" }
  | { type: "CLOSE" };

function drawerReducer(state: DrawerState, action: DrawerAction): DrawerState {
  switch (action.type) {
    case "OPEN_EDIT":
      return { mode: "edit" };
    case "OPEN_NOTE":
      return { mode: "note" };
    case "CLOSE":
      return { mode: "closed" };
  }
}

export default function PacienteDetailClient({
  paciente,
}: {
  paciente: PacienteConProximaCirugia;
}) {
  const [drawerState, dispatch] = useReducer(drawerReducer, {
    mode: "closed",
  });
  const router = useRouter();
  const handleAction = async (action: Key) => {
    if (action === "editar") {
      dispatch({ type: "OPEN_EDIT" });
      return;
    }
    if (action === "alta") {
      const promise = altaPaciente(paciente.id).then(({ data, error }) => {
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
    <>
      <Button
        variant="outline"
        isIconOnly
        onClick={() => dispatch({ type: "OPEN_NOTE" })}
      >
        <MessageSquarePlus className="size-4" />
      </Button>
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

      <Drawer
        isOpen={drawerState.mode !== "closed"}
        onOpenChange={(open: boolean) => {
          if (!open) dispatch({ type: "CLOSE" });
        }}
      >
        <Drawer.Backdrop>
          <Drawer.Content placement="bottom">
            <Drawer.Dialog>
              <Drawer.Handle />
              <Drawer.CloseTrigger />
              <Drawer.Body className="pt-4">
                {drawerState.mode === "edit" && (
                  <PatientForm
                    setOpen={() => dispatch({ type: "CLOSE" })}
                    paciente={paciente}
                  />
                )}

                {drawerState.mode === "note" && (
                  <NewNoteForm
                    setOpen={() => dispatch({ type: "CLOSE" })}
                    id={paciente.id}
                    nota={paciente.notas}
                  />
                )}
              </Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </>
  );
}
