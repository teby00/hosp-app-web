import { requireSession } from "@/lib/require-session";
import { getCirugias } from "./services";
import { ClientCirugias } from "./client";
import { searchParamsCache } from "./searchParams";
import { auth } from "@/lib/auth";

export default async function CirugiasPage({
  searchParams,
}: PageProps<"/cirugias">) {
  const session = await requireSession();
  const { success: canCreateCirugia } = await auth.api.userHasPermission({
    body: {
      userId: session?.user.id,
      permissions: {
        cirugia: ["create"],
      },
    },
  });
  const { date, type } = await searchParamsCache.parse(searchParams);
  const { data, error } = await getCirugias(date, type);

  if (error) return null;
  return (
    <div className="space-y-4 grid grid-cols-2 items-center">
      <h1 className="text-2xl font-bold">Cirugías</h1>
      <ClientCirugias cirugias={data} canCreateCirugia={canCreateCirugia} />
    </div>
  );
}
