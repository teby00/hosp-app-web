"use client";

import { ChangePasswordForm } from "@/components/forms/change-password-form";
import { Drawer, Surface, Typography } from "@heroui/react";
import { ChevronRight, RotateCcwKey } from "lucide-react";
import { useState } from "react";

export function AjustesClient() {
  const [open, setOpen] = useState(false);
  return (
    <Drawer isOpen={open} onOpenChange={setOpen}>
      <Drawer.Trigger>
        <Surface className="p-4 rounded-3xl flex gap-2 items-center justify-between cursor-pointer">
          <div className="flex gap-2 items-center">
            <RotateCcwKey className="size-4" />
            <Typography type="body-sm">Cambiar contraseña</Typography>
          </div>
          <ChevronRight className="size-4" />
        </Surface>
      </Drawer.Trigger>
      <Drawer.Backdrop>
        <Drawer.Content placement="bottom">
          <Drawer.Dialog>
            <Drawer.Handle />
            <Drawer.CloseTrigger />
            <Drawer.Body className="pt-4">
              <ChangePasswordForm setOpen={setOpen} />
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}
