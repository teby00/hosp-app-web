"use client";

import { Button, Drawer, useMediaQuery } from "@heroui/react";
import { Cirugia } from "./types";
import Component from "@/components/comp-542";
import { Plus } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { CirugiaForm } from "@/components/forms/cirugia-form";
import { getPacientesIngresados } from "./actions";

export function ClientCirugias({
  cirugias,
  canCreateCirugia,
}: {
  cirugias: Cirugia[];
  canCreateCirugia: boolean;
}) {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const [selected, setSelected] = useState<Cirugia | null>(null);
  const [open, setOpen] = useState(false);
  const [pacientes, setPacientes] = useState<
    { id: string; nombre: string; ubicacion: string | null }[]
  >([]);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!open) return;
    startTransition(async () => {
      const { data } = await getPacientesIngresados();
      setPacientes(data);
    });
  }, [open]);

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      setTimeout(() => setSelected(null), 200);
    }
  };

  const handleCreate = () => {
    setSelected(null);
    setOpen(true);
  };

  const handleEdit = (cirugia: Cirugia) => {
    setSelected(cirugia);
    setOpen(true);
  };

  return (
    <>
      {canCreateCirugia ? (
        <Button
          onClick={handleCreate}
          className="ml-auto max-sm:px-2.5 max-sm:aspect-square"
        >
          <Plus />
          <span className="max-md:sr-only max-md:px-">Agregar cirugía</span>
        </Button>
      ) : (
        <div />
      )}
      <Drawer isOpen={open} onOpenChange={handleOpenChange}>
        <Drawer.Backdrop>
          <Drawer.Content placement={isMobile ? "bottom" : "right"}>
            <Drawer.Dialog className="gap-2">
              {isMobile && <Drawer.Handle />}
              <Drawer.CloseTrigger />
              <Drawer.Header>
                <Drawer.Heading className="text-xl">
                  {selected ? "Editar cirugía" : "Nueva cirugía"}
                </Drawer.Heading>
              </Drawer.Header>
              <Drawer.Body>
                <CirugiaForm
                  setOpen={setOpen}
                  cirugia={selected}
                  pacientes={pacientes}
                  isPendingPacientes={isPending}
                />
              </Drawer.Body>
              <Drawer.Footer />
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
      <Component cirugias={cirugias} handleEdit={handleEdit} />
    </>
  );
}
