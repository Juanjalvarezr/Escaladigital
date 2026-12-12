# Backups — Escala Digital

Dos niveles de respaldo: **datos de la app** (Supabase) y **tus propios archivos** (código, env vars).

## 1. Datos en Supabase (usuarios, progreso, diagnósticos)

### Opción A — Backups automáticos de Supabase (recomendada)

- Plan **Pro** (~$25/mes): backups diarios automáticos + point-in-time recovery (PITR).
  Dashboard → Project Settings → Backups → configurar frecuencia.
- Plan **Free**: backups manuales solamente (abajo).

### Opción B — Export manual con script (gratis)

`scripts/backup-supabase.mjs` exporta todas las tablas públicas a JSON.

```bash
# 1. Obtener el service role key:
#    Supabase Dashboard → Project Settings → API → "service_role" (secret)

# 2. Ejecutar (desde la carpeta de la app):
SUPABASE_URL=https://xymfoqajotosdepudonh.supabase.co \
SUPABASE_SERVICE_ROLE_KEY=eyJ... \
node scripts/backup-supabase.mjs

# 3. Salida: backups/supabase-YYYY-MM-DD_HH-MM/*.json (una carpeta por tabla)
```

Programarlo en Windows (Task Scheduler) o cron semanal:

```
0 3 * * 0  cd "C:\...\escala-digital-app" && node scripts/backup-supabase.mjs
```

> ⚠️ El service role key da acceso total — guárdalo solo en tu `.env` local,
> nunca en el repo ni en Vercel frontend vars.

### Opción C — Export desde el dashboard (sin script)

Supabase Dashboard → Table Editor → cada tabla → menú ⋯ → "Export table to CSV".
Sirve para respaldos puntuales, no para automatizar.

## 2. Archivos del proyecto (código + configuración)

| Qué | Dónde está | Cómo respaldar |
|---|---|---|
| Código | GitHub `Juanjalvarezr/Escaladigital` | `git push` regular (ya cubierto) |
| Variables frontend | `.env` local + Vercel env vars | Copia manual a gestor de contraseñas |
| API keys de servicios | `.env`, `server/gemini-proxy/.env`, Vercel | Idem — nunca commitear |
| Tablas SQL/migraciones | `sql-listo-nueva-cuenta/` | Ya en el repo ✅ |

**Checklist mensual:**
- [ ] `git push` de todo lo pendiente
- [ ] Export JSON de Supabase (o verificar backup Pro corrió)
- [ ] Verificar que `.env` y keys están en tu gestor de contraseñas
- [ ] `vercel env ls` — confirmar que las vars de producción siguen ahí

## 3. Qué NO se respalda automáticamente

- Contenido en `localStorage` de cada usuario (progreso de invitados sin cuenta) — se pierde si el usuario limpia el navegador; es esperado.
- Sesiones activas de Supabase Auth — se regeneran solas.
