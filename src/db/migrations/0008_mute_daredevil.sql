ALTER TABLE "paciente" ADD COLUMN "edad" integer;--> statement-breakpoint
ALTER TABLE "paciente" DROP COLUMN "fecha_nacimiento";--> statement-breakpoint
ALTER TABLE "paciente" ADD CONSTRAINT "edad_valida" CHECK ("paciente"."edad" >= 0 AND "paciente"."edad" <= 120);