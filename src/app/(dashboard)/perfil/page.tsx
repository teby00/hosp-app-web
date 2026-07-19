import { Avatar, Button, Card, Description } from "@heroui/react";
import { logout } from "./actions";

export default function PerfilPage() {
  return (
    <div className="space-y-4">
      <Card>
        <Card.Content className="flex flex-row items-center gap-4">
          <Avatar></Avatar>
          <div>
            <h2>Esteban</h2>
            <Description>admin@hospital.com</Description>
          </div>
        </Card.Content>
      </Card>
      <form action={logout}>
        <Button className="w-full" type="submit">
          Cerrar sesión
        </Button>
      </form>
    </div>
  );
}
