import {
  pgTable,
  text,
  timestamp,
  boolean,
  uuid,
  varchar,
  check,
  date,
  integer,
} from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  username: varchar("username", { length: 255 }).unique().notNull(),
  displayUsername: text("display_username"),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  deletedAt: timestamp("deleted_at"),
  role: text("role").notNull().default("medico"),
  banned: boolean("banned"),
  banReason: text("ban_reason"),
  banExpires: timestamp("ban_expires", { precision: 6, withTimezone: true }),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  impersonatedBy: text("impersonated_by"),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at"),
  updatedAt: timestamp("updated_at"),
});

export const paciente = pgTable(
  "paciente",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    nombre: varchar("nombre", { length: 100 }).notNull(),
    edad: integer("edad"),
    direccion: varchar("direccion", { length: 300 }),
    ubicacion: varchar("ubicacion", { length: 30 }),
    historiaClinica: varchar("historia_clinica", { length: 5 }),
    impresionDiagnostica: varchar("impresion_diagnostica", {
      length: 100,
    }).notNull(),
    notas: varchar("notas", { length: 100 }),
    usuarioId: text("usuario_id")
      .notNull()
      .references(() => user.id),
    fechaCreacion: timestamp("fecha_creacion", { mode: "date" })
      .notNull()
      .defaultNow(),
    fechaEdicion: timestamp("fecha_edicion", { mode: "date" })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),

    fechaEliminacion: timestamp("fecha_eliminacion", { mode: "date" }),
  },
  (table) => [
    check(
      "historia_clinica_format",
      sql`${table.historiaClinica} ~ '^[0-9]{5}$'`,
    ),
    check("edad_valida", sql`${table.edad} >= 0 AND ${table.edad} <= 120`),
  ],
);

export const cirugia = pgTable("cirugia", {
  id: uuid("id").defaultRandom().primaryKey(),
  pacienteId: uuid("paciente_id")
    .notNull()
    .references(() => paciente.id, { onDelete: "restrict" }),
  fechaCirugia: date("fecha_cirugia", { mode: "string" }).notNull(),
  turno: integer("turno"),
  tipo: varchar("tipo", { length: 100 }),
  notas: varchar("notas", { length: 400 }),
  usuarioId: text("usuario_id")
    .notNull()
    .references(() => user.id),
  fechaCreacion: timestamp("fecha_creacion", { mode: "date" })
    .notNull()
    .defaultNow(),
  fechaEdicion: timestamp("fecha_edicion", { mode: "date" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),

  fechaEliminacion: timestamp("fecha_eliminacion", { mode: "date" }),
});

export type Usuario = typeof user.$inferSelect;
export type NuevoUsuario = typeof user.$inferInsert;
export type Paciente = typeof paciente.$inferSelect;
export type NuevoPaciente = typeof paciente.$inferInsert;
export type Cirugia = typeof cirugia.$inferSelect;
export type NuevaCirugia = typeof cirugia.$inferInsert;

export const pacienteRelations = relations(paciente, ({ one, many }) => ({
  createdBy: one(user, {
    fields: [paciente.usuarioId],
    references: [user.id],
  }),
  surgeries: many(cirugia),
}));

export const cirugiaRelations = relations(cirugia, ({ one }) => ({
  patient: one(paciente, {
    fields: [cirugia.pacienteId],
    references: [paciente.id],
  }),
  createdBy: one(user, {
    fields: [cirugia.usuarioId],
    references: [user.id],
  }),
}));
