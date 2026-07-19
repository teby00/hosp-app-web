# Reglas para este proyecto

## Idioma
- Escribe estas instrucciones y futuras reglas del proyecto en espanol para que sean faciles de revisar.
- Usa ingles para nombres de carpetas, modulos, archivos, funciones, variables y tipos.
- Usa espanol para textos visibles en la interfaz cuando el usuario final los vaya a leer.

## Convenciones de nombres
- Usa `kebab-case` para carpetas y archivos, por ejemplo `patient-form.tsx`, `create-patient.ts` o `patient-repository.ts`.
- Usa `PascalCase` para componentes React, tipos, interfaces y clases, por ejemplo `PatientForm`, `PatientRepository` o `CreatePatientInput`.
- Usa `camelCase` para funciones, variables, hooks, Server Actions y casos de uso, por ejemplo `createPatient`, `getPatientById` o `usePatientFilters`.
- Usa `SCREAMING_SNAKE_CASE` solo para constantes globales o valores realmente inmutables, por ejemplo `SESSION_COOKIE_NAMES`.
- Nombra hooks con prefijo `use`, componentes con sustantivos descriptivos y acciones/casos de uso con verbo + dominio.
- Evita abreviaturas ambiguas; prefiere nombres explicitos aunque sean un poco mas largos.

## Stack
- Este proyecto usa Next.js 16 con App Router, React 19, Tailwind CSS 4, HeroUI, Better Auth, Drizzle ORM y PostgreSQL.
- La aplicacion principal vive en `src/app`; las rutas privadas actuales estan bajo `src/app/(dashboard)`.
- La base de datos se define en `src/db/schema.ts` y la conexion en `src/db/index.ts`.

## Sistema visual
- HeroUI es el sistema visual predeterminado para este proyecto.
- Antes de implementar o modificar UI con HeroUI, consulta `.heroui-docs/react` y usa sus ejemplos como fuente de verdad.
- Usa componentes de HeroUI para UI nueva siempre que exista un componente o patron equivalente.
- Manten los componentes actuales de `src/components/ui` por compatibilidad; no los migres ni elimines salvo que el usuario lo pida.
- Usa `shadcn` y los componentes de `src/components/ui` solo como respaldo cuando HeroUI no cubra una necesidad concreta o cuando estes manteniendo una pantalla existente que ya depende de ellos.
- Usa iconos de `lucide-react` cuando hagan falta iconos de acciones, navegacion o estados.
- El estilo visual objetivo es limpio, moderno y minimalista, aprovechando los estilos de HeroUI como base.

## Next.js y React
- Manten las paginas como Server Components por defecto; no agregues `"use client"` a una pagina salvo que sea estrictamente necesario.
- Si una vista necesita interactividad, crea o reutiliza un componente cliente pequeno y deja la carga de datos en el servidor.
- Usa las APIs async de Next 16 correctamente, por ejemplo `params`, `searchParams`, `headers()` y `cookies()` con `await` cuando aplique.
- En Next 16, usa `src/proxy.ts` en lugar de `src/middleware.ts`.

## Autenticacion
- Todas las paginas privadas deben validar sesion en servidor con `requireSession()` antes de obtener datos de la pagina.
- El proxy solo verifica la cookie de sesion de Better Auth; no debe llamar a `getSession` ni hacer fetch a rutas API.
- Conserva las rutas de recursos de Next en el matcher del proxy, especialmente `/_next/image` y `/_next/static`.
- Manten `/login` como ruta publica salvo que el usuario indique otra cosa.

## Datos y acciones
- Usa Drizzle ORM para consultas y mutaciones de base de datos.
- Organiza la logica nueva por dominio, por ejemplo patients, surgeries, users o auth.
- Usa `src/modules/<dominio>/...` como estructura base para separar codigo por dominio.
- Evita seguir creciendo `src/app/actions.ts`; al tocar funcionalidad nueva o grande, separa acciones y casos de uso por dominio.
- Aplica clean architecture de forma pragmatica: UI y rutas en `app`, casos de uso por dominio, acceso a datos aislado y dependencias apuntando hacia adentro.
- Valida entradas de formularios y acciones con `zod` antes de escribir en la base de datos.
- Registra cambios relevantes de pacientes y cirugias en `auditLog` cuando la accion modifique datos clinicos.

## Dependencias
- NUNCA instales dependencias por tu cuenta.
- Si hace falta una dependencia nueva, actualiza solo `package.json` y avisa al usuario que ejecute `pnpm install`.
- No cambies el gestor de paquetes; este proyecto usa `pnpm`.

## Comandos
- Usa `pnpm` para los comandos del proyecto.
- `pnpm dev` - Inicia el servidor de desarrollo.
- `pnpm lint` - Ejecuta ESLint.
- `pnpm build` - Compila la aplicacion.
- `pnpm db:generate` - Genera migraciones de Drizzle.
- `pnpm db:push` - Aplica el schema a la base de datos.
- `pnpm db:seed` - Ejecuta el seed de base de datos.
