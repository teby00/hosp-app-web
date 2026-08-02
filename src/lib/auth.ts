import { betterAuth } from "better-auth";
import { username, admin } from "better-auth/plugins";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import { ac, medico, admin as adminRole } from "./permissions";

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
      roles: { medico, admin: adminRole },
    }),
  ],
  user: {
    additionalFields: {},
  },
});
