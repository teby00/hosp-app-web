"use server";

import { userSchema } from "@/components/forms/schemas/user-schema";
import { db } from "@/db";
import { user } from "@/db/schema";
import { auth } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";

export async function resetPassword(user: {
  id: string;
  name: string;
  username: string;
}) {
  try {
    await auth.api.setUserPassword({
      headers: await headers(),
      body: { newPassword: user.username, userId: user.id },
    });
    return {
      data: "Contraseña restablecida exitosamente.",
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      error: "Error al restablecer la contraseña.",
    };
  }
}

export async function addUser(data: z.output<typeof userSchema>) {
  try {
    await auth.api.createUser({
      headers: await headers(),
      body: {
        email: `${data.username}@hospital.com`,
        password: data.username,
        name: data.name,
        role: "medico",
        data: {
          username: data.username,
        },
      },
    });
    updateTag("users");
    return {
      data: "Usuario agregado exitosamente.",
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      data: null,
      error: "Error al agregar el usuario.",
    };
  }
}

export async function updateUser(
  data: z.output<typeof userSchema>,
  id: string,
) {
  try {
    await db
      .update(user)
      .set({ name: data.name, username: data.username })
      .where(eq(user.id, id));
    updateTag("users");
    return {
      data: "Usuario actualizado exitosamente.",
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      error: "Error al actualizar los datos del usuario.",
    };
  }
}

export async function deleteUser(id: string) {
  try {
    await db.update(user).set({ deletedAt: new Date() }).where(eq(user.id, id));
    updateTag("users");
    return {
      data: "Usuario eliminado exitosamente.",
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      error: "Error al eliminar el usuario.",
    };
  }
}
