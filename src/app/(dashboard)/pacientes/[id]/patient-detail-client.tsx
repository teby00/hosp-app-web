"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { PatientForm } from "../patient-form";
import { SurgeryDialog } from "@/components/cirugias/surgery-dialog";
import { deletePatient, deleteSurgery } from "@/app/actions";
import { format } from "date-fns";
import { Pencil, Trash2, Plus, Calendar } from "lucide-react";
import { toast } from "sonner";

interface PatientDetail {
  id: string;
  name: string;
  age: string;
  address: string;
  diagnosisImpression: string;
  notes: string;
  createdAt: Date;
  createdBy: { name: string } | null;
  surgeries: Array<{
    id: string;
    surgeryDate: Date;
    type: string;
    surgeon: string;
    notes: string;
  }>;
}

export function PatientDetailClient({
  patient,
}: {
  patient: PatientDetail;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [showSurgeryDialog, setShowSurgeryDialog] = useState(false);

  const handleDelete = async () => {
    if (!confirm("¿Eliminar este paciente y todas sus cirugías?")) return;
    try {
      await deletePatient(patient.id);
      toast.success("Paciente eliminado");
      router.push("/pacientes");
    } catch {
      toast.error("Error al eliminar");
    }
  };

  const handleDeleteSurgery = async (id: string) => {
    if (!confirm("¿Eliminar esta cirugía?")) return;
    try {
      await deleteSurgery(id);
      toast.success("Cirugía eliminada");
      router.refresh();
    } catch {
      toast.error("Error al eliminar");
    }
  };

  if (editing) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Editar paciente</h1>
          <Button variant="ghost" onClick={() => setEditing(false)}>
            Cancelar
          </Button>
        </div>
        <PatientForm
          initialData={{
            id: patient.id,
            name: patient.name,
            age: patient.age,
            address: patient.address,
            diagnosisImpression: patient.diagnosisImpression,
            notes: patient.notes,
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{patient.name}</h1>
          <p className="text-muted-foreground">
            Ingresado {format(patient.createdAt, "dd/MM/yyyy")}
            {patient.createdBy && ` por ${patient.createdBy.name}`}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
            <Pencil className="mr-2 h-4 w-4" />
            Editar
          </Button>
          <Button variant="destructive" size="sm" onClick={handleDelete}>
            <Trash2 className="mr-2 h-4 w-4" />
            Eliminar
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Información</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Edad</p>
              <p className="font-medium">{patient.age}</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-muted-foreground">Dirección</p>
              <p className="font-medium">{patient.address}</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-muted-foreground">
                Impresión diagnóstica
              </p>
              <p className="font-medium">{patient.diagnosisImpression}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Notas</CardTitle>
          </CardHeader>
          <CardContent>
            {patient.notes ? (
              <p className="whitespace-pre-wrap text-sm">{patient.notes}</p>
            ) : (
              <p className="text-sm text-muted-foreground">Sin notas</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Cirugías</CardTitle>
          <Button size="sm" onClick={() => setShowSurgeryDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Agregar cirugía
          </Button>
        </CardHeader>
        <CardContent>
          {patient.surgeries.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No hay cirugías planificadas
            </p>
          ) : (
            <div className="space-y-3">
              {patient.surgeries.map((s) => (
                <div
                  key={s.id}
                  className="flex items-start justify-between rounded-lg border p-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">
                        {format(s.surgeryDate, "dd/MM/yyyy HH:mm")}
                      </span>
                    </div>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Tipo:</span>{" "}
                      {s.type}
                    </p>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Cirujano:</span>{" "}
                      {s.surgeon}
                    </p>
                    {s.notes && (
                      <p className="text-sm text-muted-foreground">
                        {s.notes}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteSurgery(s.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <SurgeryDialog
        open={showSurgeryDialog}
        onOpenChange={setShowSurgeryDialog}
        patientId={patient.id}
      />
    </div>
  );
}
