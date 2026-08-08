"use client";

import {
  Button,
  Drawer,
  Dropdown,
  Key,
  Label,
  Spinner,
  toast,
  Typography,
  WarningIcon,
} from "@heroui/react";
import {
  Bird,
  EllipsisVertical,
  MessageSquarePlus,
  Pencil,
} from "lucide-react";
import { altaPaciente } from "./actions";
import { useRouter } from "next/navigation";
import { useReducer, useState } from "react";
import { PatientForm } from "@/components/forms/patient-form";
import { PacienteConProximaCirugia } from "./services";
import { NewNoteForm } from "@/components/forms/new-note-form";

type DrawerState =
  | { mode: "closed" }
  | { mode: "edit" }
  | { mode: "note" }
  | { mode: "alta" };

type DrawerAction =
  | { type: "OPEN_EDIT" }
  | { type: "OPEN_NOTE" }
  | { type: "OPEN_ALTA" }
  | { type: "CLOSE" };

function drawerReducer(state: DrawerState, action: DrawerAction): DrawerState {
  switch (action.type) {
    case "OPEN_EDIT":
      return { mode: "edit" };
    case "OPEN_NOTE":
      return { mode: "note" };
    case "CLOSE":
      return { mode: "closed" };
    case "OPEN_ALTA":
      return { mode: "alta" };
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

  const handleAction = async (action: Key) => {
    if (action === "editar") {
      dispatch({ type: "OPEN_EDIT" });
      return;
    }
    if (action === "alta") {
      dispatch({ type: "OPEN_ALTA" });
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

                {drawerState.mode === "alta" && (
                  <AltaConfirm
                    onClose={() => dispatch({ type: "CLOSE" })}
                    id={paciente.id}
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

function AltaConfirm({ id, onClose }: { id: string; onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleDelete = async () => {
    setLoading(true);
    try {
      const { error } = await altaPaciente(id);
      if (error) {
        toast.danger(error);
        return;
      } else {
        toast.success("Paciente dado de alta exitosamente");
      }
      onClose();
      router.push("/pacientes");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col justify-center items-center mt-6">
      <div className="bg-warning-soft p-4 rounded-full">
        <WarningIcon className="size-16 text-warning" />
      </div>
      <Typography type="h4">Dar de alta paciente</Typography>
      <p>¿Seguro que desea dar de alta a este paciente?</p>
      <div className="flex w-full gap-2 mt-10">
        <Button className="w-full" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button
          className="w-full bg-warning hover:bg-warning-hover focus:bg-warning-focus"
          isDisabled={loading}
          isPending={loading}
          onClick={handleDelete}
        >
          {({ isPending }) => (
            <>
              {isPending && <Spinner color="current" size="sm" />}
              <span>{isPending ? "Dando de alta..." : "Alta"}</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
