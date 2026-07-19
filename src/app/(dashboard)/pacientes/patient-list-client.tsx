"use client";

import { useState } from "react";

import { Plus } from "lucide-react";
import { Button, Drawer, useMediaQuery } from "@heroui/react";
import { PatientForm } from "@/components/forms/patient-form";

interface Patient {
  id: string;
  name: string;
  age: string;
  diagnosisImpression: string;
  notes: string;
  createdAt: Date;
  createdBy: { name: string } | null;
}

export function PatientListClient() {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Drawer isOpen={open} onOpenChange={setOpen}>
          <Button className="max-sm:px-2.5 max-sm:aspect-square">
            <Plus />
            <span className="max-md:sr-only">Nuevo paciente</span>
          </Button>
          <Drawer.Backdrop>
            <Drawer.Content placement={isMobile ? "bottom" : "right"}>
              <Drawer.Dialog>
                {isMobile && <Drawer.Handle />}
                <Drawer.CloseTrigger />
                <Drawer.Header>
                  <Drawer.Heading>Nuevo paciente</Drawer.Heading>
                </Drawer.Header>
                <Drawer.Body>
                  <PatientForm setOpen={setOpen} />
                </Drawer.Body>
                <Drawer.Footer />
              </Drawer.Dialog>
            </Drawer.Content>
          </Drawer.Backdrop>
        </Drawer>
      </div>
    </div>
  );
}
