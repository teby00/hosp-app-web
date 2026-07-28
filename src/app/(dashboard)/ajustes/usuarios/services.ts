import { db } from "@/db";
import { user } from "@/db/schema";
import { isNull } from "drizzle-orm";
import { cacheTag } from "next/cache";

export async function getUsers() {
  "use cache";
  cacheTag("users");
  try {
    const res = await db
      .select({ id: user.id, name: user.name, username: user.username })
      .from(user)
      .where(isNull(user.deletedAt));
    return {
      data: res,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      data: [],
      error: "Error al obtener los usuarios.",
    };
  }
}
