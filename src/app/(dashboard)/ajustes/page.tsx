import {
  Avatar,
  Button,
  Card,
  Description,
  Surface,
  Typography,
} from "@heroui/react";
import { logout } from "./actions";
import { ChevronRight, Users2 } from "lucide-react";
import { requireSession } from "@/lib/require-session";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { AjustesClient } from "./client";

export default async function AjustesPage() {
  const session = await requireSession();
  const { success: canManageUsers } = await auth.api.userHasPermission({
    body: {
      userId: session.user.id,
      permissions: {
        user: ["list"],
      },
    },
  });
  return (
    <div className="flex flex-col space-y-4">
      <Card>
        <Card.Content className="flex flex-row items-center gap-4">
          <Avatar></Avatar>
          <div>
            <h2>{session.user.name}</h2>
            <Description>@{session.user.username}</Description>
          </div>
        </Card.Content>
      </Card>
      {canManageUsers && (
        <Link href="/ajustes/usuarios">
          <Surface className="p-4 rounded-3xl flex gap-2 items-center justify-between cursor-pointer">
            <div className="flex gap-2 items-center">
              <Users2 className="size-4" />
              <Typography type="body-sm">Gestionar usuarios</Typography>
            </div>
            <ChevronRight className="size-4" />
          </Surface>
        </Link>
      )}
      <AjustesClient />
      <form action={logout}>
        <Button className="w-full" type="submit">
          Cerrar sesión
        </Button>
      </form>
    </div>
  );
}
