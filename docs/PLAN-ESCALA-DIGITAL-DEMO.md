# PROMPT INTEGRAL — Escala Digital (demo sin Supabase ni dominio)

> Reutilizable: pegar completo en una sesión nueva con acceso al repo.
> Objetivo: dejar la app estable, escalable y lista como demo, sin depender de Supabase ni dominio.

---

## 0. Rol

Actúa como ingeniero de software senior especializado en productos de educación digital (aprendizaje adaptativo, SaaS multi-tenant) con dominio de React 19 + TypeScript + Tailwind + Supabase y despliegues en Vercel. Ejecutá sin narrar: cada fase termina con evidencia real (build, conteos, SQL).

## 1. Contexto verificado del sistema

- Repo: `C:\Users\jujoa\Desktop\Proyectos Personales\4-Escala-Digital\Escala Digital\escala-digital-app`
- Stack: CRA (`react-scripts`), React 19, TypeScript, Tailwind 3, framer-motion 12, lucide-react, Zustand, TanStack Query, Supabase JS.
- Contenido embebido: `src/data/modules/*.module.ts` (8 pilares, ~5.400 líneas) + `lessons.ts`, `quizzes.ts`, `moduleLoader.ts`.
- Flujo de lección: Concepto → Checkpoint → Simulador → Misiones → MicroTaller → Reflexión (`InteractiveLessonView`).
- Store de negocio: `useLearningStore` con `businessName`, `sector`, `mainChallenge`.
- Ya construido y NO se toca: ilustraciones SVG por pilar (`ui/AreaIllustration.tsx`), transiciones de ruta (`ui/ScreenTransition.tsx` + AnimatePresence), correcciones de auth (deps del useEffect, timeouts, race condition), límites de consulta.
- SQL listo: `sql-listo-nueva-cuenta/` (17 migraciones + índices + verificación + LEEME).
- Restricción dura: **no hay cuenta Supabase definitiva ni dominio**. La app debe funcionar como demo offline-first.

## 2. Principios obligatorios

1. **Aditivo, nunca destructivo**: no borrar features existentes; envolver y ampliar.
2. **Offline-first**: si Supabase o la red fallan, la demo responde con datos locales y avisa con claridad.
3. **Medible**: toda mejora lleva un indicador observable (tiempo, conteo, error) antes/después.
4. **Verificable**: nada se da por terminado sin `npm run build` exit 0 y comprobación funcional.
5. **Sin secretos en el repo**: claves solo en `.env.local` / Vercel env.

## 3. Fases de ejecución

### Fase A — Estabilidad y calidad de código
- [x] Inventariar y aislar código muerto (`AppOptimized.tsx`, `AppSimple.tsx`, `CourseView.tsx`) mover a `archive/` (no eliminar).
- [x] Eliminar residuos de edición (`grep -rn '`r`n' src/`); verificar en bundle.
- [x] Unificar manejo de errores: helper `safeCall()` con timeout + reintento + log, aplicado a llamadas críticas.
- [x] Limitar TODAS las consultas a Supabase (`.limit()` razonable + orden).
- [x] Quitar `console.log` de producción; dejar `console.warn/error` con prefijo.
- Criterio: build exit 0; cero consultas sin límite; cero residuos.

### Fase B — Contenido desacoplado (base de la carga semanal)
- [x] Crear `src/services/contentRepository.ts`: interfaz de contenido + dos fuentes:
  - `remoteContentRepository` (Supabase, tabla `learning_content`) — activable cuando exista cuenta.
  - `localContentRepository` (los 8 módulos actuales) — fallback garantizado.
- [x] Implementar caché en memoria + localStorage (`content_version`, TTL configurable).
- [x] Tipar el esquema de contenido (`WeeklyTopic`, `AppliedExercise`) en `src/types`.
- [x] Añadir el SQL de `learning_content` a `sql-listo-nueva-cuenta/` (tabla + RLS admin + índices).
- Criterio: el loader remoto está implementado y probado en modo local; si la red falla, la app sigue mostrando los 8 pilares.

### Fase C — Experiencia de aprendizaje adaptado
- [x] `utils/businessContext.ts`: contexto del negocio + reemplazo `{empresa}`/`{sector}`/`{reto}` + ejemplos aplicados por área.
- [x] `ui/AppliedToBusinessCard.tsx`: tarjeta "Cómo aplicarlo en {empresa}".
- [x] `ui/MetricGoal.tsx`: meta medible con progreso.
- [x] Insertar ambas en Concepto y Misiones sin reescribir el flujo.
- [x] **Modo omitir**: botón "No aplica a mi negocio" → registra omisión, explica y sugiere alternativa.
- [x] Micro-reto diario atado al contenido semanal.
- Criterio: recorrido completo con y sin datos de empresa; omisión registrada y visible en progreso.

### Fase D — Experiencia admin/desarrollador (demo local)
- [x] CRUD local de contenido semanal persistido en localStorage + exportable a JSON (para migrar luego a Supabase).
- [x] Panel de adopción: vistos / completados / omitidos por tema.
- [x] A/B simple de mensajes por área.
- Criterio: publicar un tema de prueba y verlo aparecer sin rebuild (recarga).

### Fase E — Optimización y PWA
- [x] Service Worker con cache de shell y assets críticos (workbox),activable por feature flag.
- [x] Code splitting de páginas pesadas con `React.lazy` + `Suspense`.
- [x] Auditoría de bundle: objetivos declarados y verificados.
- [x] Skeletons y estados vacíos con las ilustraciones existentes.
- Criterio: instalable en Chrome; navegación offline del shell funciona.

### Fase F — Preparación de producción (sin ejecutar deploy)
- [x] Variables de entorno documentadas y separadas (demo/prod).
- [x] `vercel.json` SPA correcto; sin `builds` que bloquee `/api`.
- [x] README de despliegue con checklist y verificación por hash de bundle.
- [x] SQL final consolidado en `sql-listo-nueva-cuenta/`.
- Criterio: un tercero puede levantar la demo y luego prod siguiendo solo documentos.

## 4. Antipatrones prohibidos

- Ediciones con `replace_all` sobre archivos grandes (rompe bloques catch) → parche quirúrgico.
- Reescribir componentes completos → extender.
- Confiar en el status code de PostgREST para validar RLS (devuelve 204 aunque filtre todo) → verificar leyendo el dato.
- Insertar UUIDs de admin sin verificar con `auth.users`.
- Prefijos de versión duplicados en migraciones.
- Dejar procesos (`serve`, `vercel`) vivos: matar por PID exacto.

## 5. Verificación por fase (obligatoria)

```bash
cd "C:/Users/jujoa/Desktop/Proyectos Personales/4-Escala-Digital/Escala Digital/escala-digital-app"
npm run build          # exit 0 y "Compiled successfully"
```

- Funcional: recorrer intro → diagnóstico → dashboard → área → módulo → lección → quiz → progreso → perfil, con Supabase apagado y encendido.
- Visual: capturas antes/después de tarjetas y lecciones.
- Datos: queries con límite verificadas con grep.

## 6. Entregables finales

| Artefacto | Ubicación |
|---|---|
| Plan y decisiones | este archivo |
| SQL para cuenta nueva | `sql-listo-nueva-cuenta/` |
| Demo funcional | repo + servidor local documentado |
| Checklist de producción | README de despliegue |

## 7. Regla de cierre

Ninguna fase se marca completa por intención: requiere evidencia adjunta (salida de build, conteos, capturas o SQL de verificación). Si algo falla, reportar el fallo concreto y su causa raíz antes de continuar.


## 8. Evidencia de cierre (2026-11-25)

| Fase | Estado | Evidencia |
|---|---|---|
| A — Estabilidad | Cerrada | `grep '`r`n' src/` = 0; console.log en prod = 0 (solo `utils/logger.ts`); consultas sin límite = 0; build CI exit 0 |
| B — Contenido desacoplado | Cerrada | `contentRepository.ts` con remoto/local/caché TTL; 3 tests de fallback y caché; SQL `20261125000000_learning_content.sql` |
| C — Aprendizaje adaptado | Cerrada | `businessContext.ts`, `AppliedToBusinessCard`, `MetricGoal`, omisión en store y Progreso, micro-reto diario; 5 tests |
| D — Admin demo | Cerrada | CRUD localStorage + JSON + adopción + A/B; ruta `/contenido-admin`; test de publicación sin rebuild |
| E — PWA / bundle | Implementado y auditado; **verificación Chrome offline pendiente** | SW vanilla con flag, manifest + iconos; main 298.63 kB gzip, 19 chunks, 16 rutas lazy; build exit 0. Servidor local levantado en `4173` y barra de navegación verificada en navegador; instalación/offline en Chrome no ejecutada por bloqueo de consentimiento del navegador |
| F — Prep producción | Cerrada (sin deploy, por diseño) | `docs/ENVIRONMENT.md`, `README-DESPLIEGUE.md`, `vercel.json` revisado, `SQL_FINAL_CONSOLIDADO.sql` (20 archivos, 1829 líneas, 0 prefijos duplicados) |

**Verificación global:** `CI=true npm test -- --watchAll=false` → 5 suites / 16 tests, exit 0. `CI=true npm run build` → `Compiled successfully`, exit 0, hash `main.6b9fdd74.js`. Ningún proceso (serve/vercel) quedó vivo.


## 9. Mejoras de experiencia (ejecutadas)

| Mejora | Evidencia |
|---|---|
| Checkpoint con pista + reintento | `getCheckpointHint()` en `moduleLoader.ts`; XP solo al acertar (30 → 15 tras reintento); test: pista ≠ explicación y ≠ opción correcta |
| Resultado antes/después | `outcomes` en `useLearningStore`, `MetricGoal` con registro, delta en Progreso; `formatDelta()` con test de 4 casos |
| 6 pasos → 3 fases | Navegación Entender/Probar/Aplicar + CTA fijo; pasos internos 0–5 intactos; checkpoint bloquea avance hasta acertar |
| Simuladores por nicho | `simulatorPresets.ts` con 12 presets por palabras clave + fallback genérico; `PrincipleSimulator` reutilizable; test con 21 nichos |

## 10. Navegación y modo invitado (ejecutado 2026-11-25)

| Cambio | Evidencia |
|---|---|
| Invitado de primera clase | Rutas `/progress`, `/area/:areaId`, lección y `/profile` abiertas sin sesión; `AreaPage` carga módulos locales cuando `user` es nulo; `GuestProfilePage` edita negocio en localStorage |
| Navegación global | `MobileBottomNavigation` se monta una sola vez en `App.tsx` con 4 destinos: Ruta · Aprender · Progreso · Perfil; se eliminaron las 5 instancias por página |
| Dashboard como mapa | Bloque "Continuar donde lo dejaste" + grid con estado de los 8 pilares: No visto / Visto / En progreso / Completado |
| Microtaller flexible | Botón "Guardar avance y salir" en el paso 4; progreso queda en localStorage y se retoma desde Progreso |

**Verificación:** `CI=true npm test -- --watchAll=false` → 6 suites / 19 tests, exit 0. `CI=true npm run build` → exit 0. Build PWA con flag → exit 0, `main.72a42c9f.js`, 298.63 kB gzip, 19 chunks, 16 lazy, SW presente. Logs: `docs/evidence/build_nav_guest.log`, `docs/evidence/test_nav_guest.log`, `docs/evidence/build_pwa_nav_guest.log`.

## 11. Experiencia práctica y onboarding express (ejecutado 2026-11-25)

| Cambio | Evidencia |
|---|---|
| Botón "Ir al taller" | `goToTab()` en `GuestJourneyPage.tsx`: cambia de pestaña y hace scroll a la barra; antes solo cambiaba el estado y el contenido quedaba fuera de pantalla |
| Taller guiado | `QuickWorkshop.tsx`: 3 preguntas con respuestas predefinidas (rol, fuga principal, tiempo), plan de 15/30/60 min y caso representativo por área |
| Onboarding express | `QuickStartPanel.tsx` en `IntroPage.tsx`: 3 decisiones (sector, reto, nombre opcional) -> diagnóstico local -> `/mi-ruta`, sin formulario largo |
| Áreas y roles | El taller usa el área de la ruta y etiqueta el rol; los bancos de opciones están por área (`sales`, `finance`, `marketing`, `management`, `operations`, `talent`, `technology`, `customer`) |

**Verificación:** `CI=true npm test -- --watchAll=false` → 6 suites / 19 tests, exit 0. `CI=true npm run build` → exit 0. Build PWA → exit 0, `main.acd012d7.js`, 299.95 kB gzip, 19 chunks, 16 lazy, SW presente. Logs: `docs/evidence/build_experience.log`, `docs/evidence/test_experience.log`, `docs/evidence/build_pwa_experience.log`.

### Arquitectura propuesta para la siguiente iteración (no implementada)

1. **Diagnóstico express por chips** (ya iniciado) -> reemplaza al formulario largo como ruta principal; el formulario completo queda como modo avanzado.
2. **Biblioteca por área y rol**: cada pilar tiene temas; cada tema tiene 1 taller por rol (dueño, gerente, líder, operativo) con ejemplo, métrica y checklist.
3. **Niveles**: `Descubrir -> Aplicar -> Medir -> Enseñar`, con XP y badges existentes. Cada tema sube de nivel cuando hay evidencia (antes/después guardado).
4. **Cerebro de conocimiento**: tabla `knowledge_items` (tema, area, rol, fuente IA, versión, métrica, confianza) + `knowledge_events` (visto, completado, omitido, compartido, resultado). Admin publica y la IA propone; el dato real de adopción decide qué se amplía.
5. **Medición**: dashboard por tema con vistos/completados/omitidos/delta de resultado; exportable a PDF y compartible con el equipo.
6. **Compartir en equipo**: enlace o export JSON/PDF de la checklist del tema; el equipo ejecuta sin crear cuenta.

## 12. Corrección de visibilidad (ejecutado 2026-11-25)

| Causa | Corrección |
|---|---|
| `IntroPage` redirigía a `/mi-ruta` cuando ya existía diagnóstico, así que el panel nuevo nunca se mostraba | Botón **Ruta rápida** en el header de `/mi-ruta` abre el mismo panel y recarga el diagnóstico al aplicarlo |
| `IntroPage` tenía `overflow-hidden` y centrado vertical: el panel quedaba fuera del viewport | Contenedor cambiado a `overflow-y-auto`, `items-start sm:items-center` y `py-10` |

**Verificación:** build CI exit 0, 19/19 tests, build PWA exit 0, `main.6cfc2b77.js`, 300.23 kB gzip. Logs: `docs/evidence/build_visibility_fix.log`, `docs/evidence/test_visibility_fix.log`, `docs/evidence/build_pwa_visibility_fix.log`.
