import { db } from "@/db";
import { paciente, cirugia } from "@/db/schema";
import { count, gte, lte, and } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ClipboardList, CalendarDays } from "lucide-react";
import { startOfDay, endOfDay, addDays } from "date-fns";
import { PatientListPreview } from "./patient-list-preview";
import { requireSession } from "@/lib/require-session";

async function getDashboardData() {
  const patientCount = await db.select({ count: count() }).from(paciente);
  const surgeryCount = await db.select({ count: count() }).from(cirugia);

  const today = new Date();
  const in7Days = addDays(today, 7);
  const upcomingSurgeries = await db
    .select({ count: count() })
    .from(cirugia)
    .where(
      and(
        gte(cirugia.fechaCirugia, startOfDay(today)),
        lte(cirugia.fechaCirugia, endOfDay(in7Days)),
      ),
    );

  const recentPatients = await db.query.paciente.findMany({
    limit: 5,
    orderBy: (p, { desc }) => [desc(p.fechaCreacion)],
    with: { createdBy: true },
  });

  return {
    patientCount: patientCount[0].count,
    surgeryCount: surgeryCount[0].count,
    upcomingCount: upcomingSurgeries[0].count,
    recentPatients,
  };
}

export default async function DashboardPage() {
  await requireSession();
  const data = await getDashboardData();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Pacientes
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{data.patientCount}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Cirugías
            </CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{data.surgeryCount}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Cirugías próximas (7 días)
            </CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{data.upcomingCount}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Últimos pacientes ingresados
          </CardTitle>
        </CardHeader>
        <CardContent>
          <PatientListPreview patients={data.recentPatients} />
        </CardContent>
      </Card>
    </div>
  );
}
