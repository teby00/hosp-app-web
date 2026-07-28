import { betterAuth } from "better-auth";
import { username, admin } from "better-auth/plugins";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import { ac, medico } from "./permissions";
import { adminAc } from "better-auth/plugins/admin/access";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  plugins: [
    username({ minUsernameLength: 6 }),
    admin({
      defaultRole: "medico",
      ac,
      roles: { medico, admin: adminAc },
    }),
  ],
  user: {
    additionalFields: {},
  },
});
