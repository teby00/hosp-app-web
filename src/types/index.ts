import type { User } from "better-auth";

export type Role = "medico" | "tecnico" | "enfermero";

export type ExtendedUser = User & {
  role: Role;
  isAdmin: boolean;
};
