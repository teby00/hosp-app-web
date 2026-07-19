"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createSurgery } from "@/app/actions";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  patientId: string;
}

export function SurgeryDialog({ open, onOpenChange, patientId }: Props) {
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set("patientId", patientId);

    try {
      await createSurgery(formData);
      toast.success("Cirugía planificada");
      onOpenChange(false);
      router.refresh();
    } catch {
      toast.error("Error al crear la cirugía");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Planificar cirugía</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="surgeryDate">Fecha y hora</Label>
            <Input
              id="surgeryDate"
              name="surgeryDate"
              type="datetime-local"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">Tipo de cirugía</Label>
            <Input
              id="type"
              name="type"
              placeholder="Ej: Colecistectomía, Apendicectomía..."
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="surgeon">Cirujano</Label>
            <Input
              id="surgeon"
              name="surgeon"
              placeholder="Nombre del cirujano"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Notas</Label>
            <Textarea id="notes" name="notes" placeholder="Observaciones..." />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit">Planificar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
