"use server";
import { changePasswordSchema } from "@/components/forms/schemas/change-password-schema";
import { auth } from "@/lib/auth";
import { APIError } from "better-auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import z from "zod";

export async function logout() {
  await auth.api.signOut({
    headers: await headers(),
  });
  redirect("/login");
}

export async function changePassword(
  data: z.output<typeof changePasswordSchema>,
) {
  try {
    await auth.api.changePassword({
      body: {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        revokeOtherSessions: true,
      },
      headers: await headers(),
    });
    return {
      data: "La contraseña se editó exitosamente",
      error: null,
    };
  } catch (e) {
    console.error(e);
    if (e instanceof APIError && e.body?.code === "INVALID_PASSWORD") {
      return { data: null, error: "La contraseña actual es incorrecta" };
    }
    return { data: null, error: "Error al cambiar la contraseña" };
  }
}
