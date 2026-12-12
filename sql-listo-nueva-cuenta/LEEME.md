# SQL listo para nueva cuenta — Escala Digital

Carpeta con el SQL canónico de la app, en orden de aplicación, para levantar el
schema en una cuenta Supabase nueva (el proyecto actual vive en otra cuenta).

## Orden de aplicación

Correr en este orden exacto (el nombre de cada archivo ya indica la secuencia):

| # | Archivo | Qué hace |
|---|---|---|
| 1 | `20260908000000_data_architecture_normalization.sql` | Normaliza arquitectura de datos previa |
| 2 | `20260908005000_v1_core_foundation.sql` | Núcleo: companies, users, company_members + RLS base |
| 3 | `20260908010000_process_academy_company_plan.sql` | Academia de procesos y planes de empresa |
| 4 | `20260908020000_learning_events_hardening.sql` | Endurece tabla de eventos de aprendizaje |
| 5 | `20260908030000_v1_legacy_compatibility.sql` | Compatibilidad con tablas legacy |
| 6 | `20260908040000_auth_profile_trigger.sql` | Trigger que crea `public.users` al registrarse |
| 7 | `20260908050000_company_invitations.sql` | Invitaciones (`claim_company_invitation`) |
| 8 | `20260908060000_product_hardening.sql` | Endurecimiento de producto |
| 9 | `20260908070000_platform_admin_insights.sql` | Métricas de administración de plataforma |
| 10 | `20260925_ai_knowledge_repository.sql` | Repositorio local de conocimientos IA |
| 11 | `20261007000000_guest_journey_persistence.sql` | Persistencia del recorrido de invitado |
| 12 | `20261008000000_platform_admin_feedback.sql` | Feedback de admins |
| 13 | `20261008010000_guest_workshop_response.sql` | Respuestas de microtaller de invitado |
| 14 | `20261017000000_fix_rls_recursion_and_user_settings.sql` | **Corrige recursión infinita de RLS** y ajustes de usuario |
| 15 | `20261028000000_platform_admin_rls_policies.sql` | Políticas RLS de administración |
| 16 | `20261028010000_analytics_and_tool_clicks.sql` | `analytics_events` y `tool_clicks` |
| 17 | `20261028020000_user_quizzes.sql` | Quizzes de usuario |
| 18 | `98_indexes.sql` | Índices de escala (progreso, diagnósticos, miembros) |
| 19 | `99_verificacion.sql` | Chequeos de salud: tablas, RLS, políticas |
| 20 | `20261125000000_learning_content.sql` | Contenido semanal desacoplado (`learning_content`) + RLS admin + índices |

## Cómo aplicarlo

**Opción A — SQL Editor (recomendada para una cuenta nueva).**
Pegar archivo por archivo en el orden de la tabla. No todo junto: el SQL Editor
ejecuta por statement y un fallo aislado en un archivo no debe tumbar los demás.

**Opción B — CLI vinculada.**
```bash
supabase link --project-ref <NUEVO_PROJECT_REF>
supabase db push        # aplica migraciones pendientes desde supabase/migrations/
```
Para eso, copiar el contenido de esta carpeta a `supabase/migrations/` del repo
de la nueva cuenta respetando los mismos nombres (ya están prefijados por fecha,
así que `db push` los ordena solo).

## Reglas y advertencias (verificadas en producción)

1. **No reutilizar prefijos de versión entre migraciones**: dos archivos con el
   mismo prefijo colisionan en `supabase_migrations.schema_migrations` (clave
   primaria) y provocan rollback en cadena.
2. **RLS sin recursión**: las políticas de `platform_admins` y `company_members`
   deben ser no recursivas (`USING (user_id = auth.uid())`). Si una política
   consulta la misma tabla dentro de su propia expresión, Postgres responde
   `infinite recursion detected`. El fix está en el archivo 14.
3. **`analytics_events.company_id` es FK de `companies`**: insertar la empresa
   antes del evento; del modo contrario el error es `23503`.
4. **Usuario administrador**: `platform_admins` solo tiene `user_id`. Para dar
   acceso a una cuenta, crear el usuario en Auth primero y luego insertar su id.
   El id de `jujoalri@hotmail.com` en la cuenta actual es
   `2658f75a-ca68-44b5-8c58-c4b88ce75290`, pero **verificarlo siempre** con
   `sb.auth.admin.listUsers()`: el UUID cambia entre cuentas y reusar uno viejo
   deja al admin sin acceso sin mensaje claro.
5. **`SELECT auth.uid()` devuelve null en el SQL Editor** (no hay sesión).
   Para buscar usuarios usar `SELECT id FROM auth.users WHERE email = '...'`.
6. **Envolvés el admin de desarrollo**: si una política de SELECT sobre
   `platform_admins` falta, el admin válido recibe "sin permisos". Crear la
   política `FOR SELECT USING (user_id = auth.uid())`.

## Verificación mínima post-aplicación

Correr `99_verificacion.sql` y confirmar:

- Las tablas listadas existen (`companies`, `users`, `company_members`,
  `user_diagnostics`, `user_progress`, `user_lessons`, `user_quizzes`,
  `analytics_events`, `tool_clicks`, `platform_admins`).
- `rlsap` / RLS habilitado en las tablas con datos de usuarios.
- Sin errores de recursión en `platform_admins` ni `company_members`.
- Un `INSERT` de prueba en `analytics_events` (con `company_id` real) no falla.

## Nota de estado

Este SQL es el acumulado real del proyecto, incluidos los fixes de RLS que se
aplicaron a mano en su momento. Los archivos `RLS_FIX*.sql` y
`APPLY_ALL_MIGRATIONS.sql` que están en la raíz del repositorio son histórico:
no hace falta aplicarlos si se sigue este orden.
