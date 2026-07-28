import { requireSession } from "@/lib/require-session";
import { Button, Typography } from "@heroui/react";
import { getUsers } from "./services";
import { forbidden } from "next/navigation";
import UserClient from "./client";
import { auth } from "@/lib/auth";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export default async function UsuariosPage() {
  const session = await requireSession();
  const { success: canManageUsers } = await auth.api.userHasPermission({
    body: {
      userId: session.user.id,
      permissions: {
        user: ["list"],
      },
    },
  });
  if (!canManageUsers) {
    forbidden();
  }
  const { data, error } = await getUsers();

  if (error) {
    return <div>{error}</div>;
  }
  return (
    <div className="grid grid-cols-2 space-y-4">
      <div className="flex items-center gap-2">
        <Link href="/ajustes">
          <Button variant="ghost" isIconOnly>
            <ChevronLeft />
          </Button>
        </Link>
        <Typography type="h3">Usuarios</Typography>
      </div>
      <UserClient usuarios={data} />
    </div>
  );
}
