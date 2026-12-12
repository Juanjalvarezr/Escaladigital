# Auditoría de estructura y datos — Escala Digital

Fecha: 2026-11-25. Alcance: repo local `escala-digital-app`. Sin deploy, sin conexión a Supabase remoto.

## Hallazgos verificados por el auditor principal

| ID | Severidad | Ubicación | Evidencia | Impacto | Corrección propuesta |
|---|---|---|---|---|---|
| A1 | Alta | `APPLY_ALL_MIGRATIONS.sql:293`, `database-setup.sql:55`, `sql-listo-nueva-cuenta/` | Tres fuentes de esquema conviven. En `user_lessons`, `summary` es `NOT NULL` en APPLY_ALL pero nullable en database-setup; `duration` es `NOT NULL` vs `DEFAULT 15`. Las migraciones nuevas no crean `user_lessons`/`saved_lessons`. | Un tercero que siga solo `LEEME.md` no reproduce el esquema que el código usa (`SupabaseLessonView.tsx:104,182`). Riesgo de insert fallido si cambia el proveedor del dato. | Consolidar un único `SCHEMA_FINAL.sql` generado desde las migraciones; declarar `database-setup.sql` y `APPLY_ALL_MIGRATIONS.sql` como legacy; verificar con `information_schema.columns`. |
| A2 | Alta | `escala:userProfile:v1` en 12 puntos (`App.tsx:77,111,149,344`; `UserActivityForm.tsx:95,96,129`; `ProfilePage.tsx:73,82`; `GuestJourneyPage.tsx:37`; `AuthPage.tsx:17`; `NicheOnboarding.tsx:28`) | Misma clave con al menos 3 formas: `{nombre, companyName, ...}`, `{businessType, businessStage, niche, ...}` y objeto parcial. `QuickStartPanel.tsx` escribe perfil en Zustand pero **no** actualiza esta clave. | El header de `/mi-ruta` y el perfil pueden mostrar nombre/empresa vieja después de usar "Ruta rápida". | Definir `GuestProfile` tipado y un único módulo `guestProfile.ts` con `read/write/merge`; migrar los 12 puntos a ese módulo. |
| A3 | Media | `PLAN-ESCALA-DIGITAL-DEMO.md:121` | La sección 8 sigue afirmando `5 suites / 16 tests` y hash `main.6b9fdd74.js`. El documento contiene 4 hashes distintos sin marcar cuál es vigente. | Evidencia histórica se lee como estado actual; rompe el criterio de cierre del propio plan. | Marcar secciones 8-10 como históricas y dejar un único bloque "Estado actual" con hash y tests vigentes. |
| A4 | Media | `src/data/modules/customer.module.ts:81,487`, `management.module.ts`, `talent.module.ts`, `technology.module.ts` | 7 títulos repetidos dentro del mismo módulo (`Customer Journey Map`, `NPS Survey Template`, `CEO Time Audit`, `1-on-1 Agenda`, `Tech Stack Audit`, `Integration Blueprint`, `Dashboard Templates`). | No parece bug de render (IDs distintos y están en `resources` vs `templates`), pero si se usa `title` como key o índice se pierde trazabilidad. | Mantener, pero usar `id` como clave canónica y documentar que recursos y plantillas pueden compartir nombre. |
| A5 | Baja | `src/**/*.{ts,tsx}` | 71 usos de `any`; 115 llamadas `console.*` (70 error, 44 warn, 1 log, 1 info). `console.log` productivo = 0 (el único está en `utils/logger.ts`). | Ruido de tipos; los `console.error/warn` no pasan por el logger central. | Reducir `any` en servicios; enrutar `console.error/warn` al logger con niveles. |

## Conteos

- Alta: 2
- Media: 2
- Baja: 1

## Verificación de contextura

- 8 áreas consistentes entre `types/index.ts`, `QuickWorkshop.tsx` y el contenido embebido.
- 21 archivos SQL en `sql-listo-nueva-cuenta/`, sin prefijos de versión duplicados.
- Build CI y PWA exit 0; 19/19 tests en el estado actual (`main.6cfc2b77.js`).
