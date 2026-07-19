"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createPatient, updatePatient } from "@/app/actions";

interface Props {
  initialData?: {
    id: string;
    name: string;
    age: string;
    address: string;
    diagnosisImpression: string;
    notes: string;
  };
}

export function PatientForm({ initialData }: Props) {
  const router = useRouter();
  const isEditing = !!initialData;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      if (isEditing && initialData) {
        await updatePatient(initialData.id, formData);
        toast.success("Paciente actualizado");
      } else {
        await createPatient(formData);
        toast.success("Paciente creado");
      }
      router.push("/pacientes");
      router.refresh();
    } catch {
      toast.error("Error al guardar el paciente");
    }
  };

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>
          {isEditing ? "Editar paciente" : "Registrar nuevo paciente"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre completo</Label>
            <Input
              id="name"
              name="name"
              defaultValue={initialData?.name}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="age">Edad</Label>
              <Input
                id="age"
                name="age"
                defaultValue={initialData?.age}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Dirección</Label>
              <Input
                id="address"
                name="address"
                defaultValue={initialData?.address}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="diagnosisImpression">
              Impresión diagnóstica
            </Label>
            <Textarea
              id="diagnosisImpression"
              name="diagnosisImpression"
              defaultValue={initialData?.diagnosisImpression}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notas</Label>
            <Textarea
              id="notes"
              name="notes"
              defaultValue={initialData?.notes}
              placeholder="Pendiente a cirugía, falta hemoglobina, etc."
              className="min-h-[100px]"
            />
          </div>

          <div className="flex gap-2">
            <Button type="submit">
              {isEditing ? "Guardar cambios" : "Crear paciente"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
