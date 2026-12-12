# Variables de entorno — Escala Digital

Principio: **sin secretos en el repo**. Solo `.env.local` (local, ignorado por git) y Vercel Environment Variables (producción).

> CRA expone toda variable `REACT_APP_*` al browser. Usar solo valores públicos (URL, anon key, flags). Las claves privadas de Gemini van en el proxy `/api/gemini`, nunca en el bundle.

| Variable | Demo local (sin Supabase) | Producción | Uso |
|---|---|---|---|
| `REACT_APP_SUPABASE_URL` | Vacía → modo offline-first | URL del proyecto Supabase | Cliente Supabase |
| `REACT_APP_SUPABASE_ANON_KEY` | Vacía → modo offline-first | Anon key real (no redactada) | Cliente Supabase |
| `REACT_APP_GEMINI_PROXY_URL` | `http://localhost:3001/api/gemini` | `/api/gemini` | Proxy IA |
| `REACT_APP_SENTRY_DSN` | Opcional | DSN de producción | Observabilidad |
| `REACT_APP_ENABLE_PWA` | `true` solo si se prueba SW | `true` (recomendado) | Activa registro del Service Worker |
| `GEMINI_API_KEY` | Solo en el proxy local | Solo en Vercel env (server) | Llamadas a Google |
| `GEMINI_MODEL` | `gemini-3.8-flash` | Igual | Modelo principal |
| `GEMINI_FALLBACK_MODELS` | Lista separada por comas | Igual | Respaldo del modelo |

## Separación demo / prod

- **Demo**: sin Supabase = fallback local de 8 pilares + localStorage. Sin red, sin dominio, sin build especial.
- **Prod**: mismos archivos + env de Vercel. El bundle se reconstruye en Vercel; no subir `.env.local` (eliminarlo antes de deploy).
- **PWA**: el SW se registra solo en producción (`NODE_ENV=production`) y con flag `REACT_APP_ENABLE_PWA=true` o `localStorage['escala:pwa-enabled:v1']='1'`.

## Verificación rápida

```bash
# demo sin Supabase
npm install
npm start

# build PWA (flag en tiempo de build)
REACT_APP_ENABLE_PWA=true npm run build
```

Cero secretos en el repo: `grep -R "AIza\|eyJhbGciOi" src/ public/` debe devolver 0 coincidencias reales.
