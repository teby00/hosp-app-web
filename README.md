# Hosp App Web

> Aplicación para gestionar pacientes ingresados y programar cirugías

Estado: Trabajo en progreso — primera subida al repositorio.

## Resumen

Es una aplicación para la gestión de pacientes ingresados y la programación de cirugías en un servicio de Ortopedia y Traumatología. Permite administrar historiales de pacientes, agendar intervenciones, y visualizar calendarios y turnos. El proyecto utiliza prácticas modernas de Next.js con App Router y Drizzle ORM para la persistencia en PostgreSQL.

## Stack tecnológico

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- HeroUI
- Drizzle ORM
- PostgreSQL
- pnpm como gestor de paquetes

## Estructura principal

- `src/app` — Páginas y routes (las rutas privadas bajo `src/app/(dashboard)`).
- `src/components` — Componentes compartidos (UI, forms, views).
- `src/db` — Definición del schema y conexión a la base de datos.
- `src/lib` — Utilidades, autenticación y helpers.

## Requisitos previos

- Node.js (recomendado 18+)
- pnpm
- PostgreSQL (o conexión a una instancia remota)

## Configuración local (rápida)

1. Copiar/crear el archivo de variables de entorno con la cadena de conexión a la base de datos y secretos (por ejemplo, `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`):
2. Instalar dependencias:

```bash
pnpm install
```

3. Generar / aplicar esquema de Drizzle y seeds (si procede):

```bash
pnpm db:generate   # generar migraciones (si se requiere)
pnpm db:push       # aplicar schema a la base de datos
pnpm db:seed       # opcional: ejecutar seed
```

4. Iniciar servidor de desarrollo:

```bash
pnpm dev
```

Otros comandos útiles:

```bash
pnpm lint
pnpm build
```

## Notas del proyecto

- Este repositorio sigue convensiones internas del equipo (ver `AGENTS.md`).
- No se instalan dependencias automáticamente desde scripts del agente; si haces cambios en `package.json`, ejecuta `pnpm install` localmente.
- Las páginas son Server Components por defecto; añade `"use client"` solo cuando sea estrictamente necesario.

## Cómo contribuir

- Abrir issues o pull requests para bugs o mejoras.
- Para cambios de DB, añade migraciones y documenta el cambio.
