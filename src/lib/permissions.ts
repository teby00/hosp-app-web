import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";

export const statement = {
  ...defaultStatements,
  paciente: ["create", "read", "update", "delete"],
  cirugia: ["create", "read", "update", "delete"],
} as const;

export const ac = createAccessControl(statement);

export const admin = ac.newRole({
  ...adminAc.statements,
  paciente: ["create", "read", "update", "delete"],
  cirugia: ["create", "read", "update", "delete"],
});

export const medico = ac.newRole({
  paciente: ["create", "read", "update"],
  cirugia: ["read"],
});
