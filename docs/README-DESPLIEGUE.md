# Despliegue y verificación — Escala Digital

Todo lo que un tercero necesita para levantar la demo y luego producción. Sin deploy ejecutado en esta fase.

## 1. Demo local (sin Supabase ni dominio)

```bash
cd "<repo>/escala-digital-app"
npm install
npm start
```

- Abre `http://localhost:3000`. Sin `.env.local`, la app entra en modo offline-first y muestra los 8 pilares desde `src/data/modules/`.
- Panel de contenido: `http://localhost:3000/contenido-admin`. Publicar un tema aparece tras recargar, sin rebuild.
- Diagnóstico: `http://localhost:3000/?start=diagnostic`. Si Gemini no responde, usa fallback determinístico.

Recorrido funcional a verificar: intro → diagnóstico → dashboard → área → módulo → lección → quiz → progreso → perfil. Repetir con Supabase apagado y encendido.

## 2. Build de producción (local)

```bash
CI=true npm run build
```

Criterio: `Compiled successfully`, exit 0, cero warnings (CI los convierte en error).

```bash
CI=true npm test -- --watchAll=false
```

Evidencia de esta sesión: 4 suites / 15 tests en las fases B–D; build CI exit 0.

### Auditología del bundle (verificable)

```bash
python - <<'PY'
import glob, gzip, os, re
main = glob.glob('build/static/js/main.*.js')[0]
gz = len(gzip.compress(open(main,'rb').read()))/1024
chunks = len(glob.glob('build/static/js/*.chunk.js'))
lazy = len(re.findall(r'React\.lazy\(', open('src/App.tsx', encoding='utf-8').read()))
print('main gzip kB:', round(gz,2), '| chunks:', chunks, '| lazy:', lazy)
print('SW:', os.path.exists('build/service-worker.js'), '| manifest:', os.path.exists('build/manifest.json'))
PY
```

Objetivos verificados: main < 320 kB gzip, chunks >= 10, lazy >= 10, SW y manifest presentes. Última medición: 300.23 kB / 19 chunks / 16 lazy / SW OK (`main.6cfc2b77.js`).

## 3. Producción (Vercel)

- Proyecto oficial: `juan-579b/escaladigital`, `projectId=prj_MguKHZ7XH8hnTUMgxV1RQGHfy1U1`.
- Antes de cualquier deploy: `vercel whoami` debe devolver `juan-579b`. Con otra cuenta se crea un proyecto duplicado.
- `vercel.json`: `outputDirectory=build`, rewrites de `/api/(.*)` y routes con fallback SPA. **Sin array `builds`** (bloquea la detección de `/api`).
- Borrar `.env.local` antes de deploy. Configurar las variables de `docs/ENVIRONMENT.md` en el dashboard de Vercel (Producción).
- Aplicar SQL a la cuenta nueva en el orden de `sql-listo-nueva-cuenta/LEEME.md` (20 archivos; consolidado en `SQL_FINAL_CONSOLIDADO.sql`).
- RLS se valida **leyendo el dato**, nunca por status code de PostgREST.

```bash
vercel --prod --yes
```

## 4. Verificación por hash de bundle

Tras el deploy, comparar el hash publicado con el local:

```bash
# local
ls build/static/js/main.*.js

# remoto
curl -s https://<dominio>/ | grep -o '/static/js/main\.[a-z0-9]*\.js' | head -1
```

Si el hash remoto es anterior, el navegador tiene caché: hard refresh (Ctrl+Shift+R) o DevTools →Disable cache.

## 5. Notas de alcance

- No hay cuenta Supabase definitiva ni dominio asignado en esta fase: **no se ejecutó deploy**.
- El Service Worker es vanilla (sin dependencia workbox) con cache del shell y assets `/static/`; compila y se registró. Servidor local autorizado y levantado en `4173`: se verificó en navegador la barra global de 4 destinos. La instalación/offline en Chrome sigue sin ejecutarse por bloqueo de consentimiento del navegador.
- Procesos: si se levanta un servidor para probar, matar por PID exacto. Ningún proceso quedó vivo al cierre.
