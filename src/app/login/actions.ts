"use server";

import { auth } from "@/lib/auth";
import { cookies, headers } from "next/headers";
import { parseSetCookieHeader, toCookieOptions } from "better-auth/cookies";
import { z } from "zod";
import { loginSchema } from "@/app/login/schema";

async function setAuthCookies(setCookieHeader: string | null) {
  if (!setCookieHeader) return;

  const parsedCookies = parseSetCookieHeader(setCookieHeader);
  const cookieStore = await cookies();

  for (const [name, attributes] of parsedCookies.entries()) {
    cookieStore.set(name, attributes.value, toCookieOptions(attributes));
  }
}

export async function login(data: z.output<typeof loginSchema>) {
  try {
    const result = await auth.api.signInUsername({
      body: data,
      headers: await headers(),
      returnHeaders: true,
    });

    await setAuthCookies(result.headers.get("set-cookie"));
    return { error: null };
  } catch (e) {
    console.error(e);
    return { error: "Error al iniciar session" };
  }
}
