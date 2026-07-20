import { Users, ClipboardList, Slice } from "lucide-react";
import { requireSession } from "@/lib/require-session";
import { Card } from "@heroui/react";

export default async function DashboardPage() {
  await requireSession();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Inicio</h1>

      <div className="grid gap-4 grid-cols-2">
        <Card>
          <Card.Header className="flex flex-row items-center justify-between gap-2">
            <div className="p-2 bg-accent/20 rounded-2xl">
              <Users className="size-6 text-accent" />
            </div>
            <span>Total de Pacientes</span>
          </Card.Header>
          <Card.Content>
            <p className="text-2xl font-bold">22</p>
          </Card.Content>
        </Card>

        <Card>
          <Card.Header className="flex flex-row items-center justify-between gap-2">
            <div className="p-2 bg-accent/20 rounded-2xl">
              <Slice className="size-6 text-accent" />
            </div>
            <span>Cirugías programadas</span>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </Card.Header>
          <Card.Content>
            <p className="text-2xl font-bold">3</p>
          </Card.Content>
        </Card>
      </div>

      {/*       <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Últimos pacientes ingresados
          </CardTitle>
        </CardHeader>
        <CardContent>
          <PatientListPreview patients={data.recentPatients} />
        </CardContent>
      </Card> */}
    </div>
  );
}
