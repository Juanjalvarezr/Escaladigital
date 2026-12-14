/**
 * Reset único de datos de usuario en localStorage (lanzamiento "app nueva").
 *
 * Elimina todas las llaves `escala:*` que guardan progreso/datos del usuario.
 * Conserva preferencias y cachés que no son progreso: tema, sonido, PWA,
 * caché de contenido, ID de invitado y flags de admin/experimentos.
 *
 * Se ejecuta una sola vez por navegador (flag `escala-reset:v1`, que no usa
 * el prefijo `escala:` justamente para no ser purgado).
 */

const RESET_FLAG = 'escala-reset:v1';

/** Prefijos de llaves `escala:` que NO se borran (preferencias/caché/sistema). */
const KEEP_PREFIXES = [
  'escala:theme',
  'escala:sound_enabled',
  'escala:pwa-enabled',
  'escala:debug',
  'escala:content_version',
  'escala:content-cache',
  'escala:ai_knowledge_repo',
  'escala:guest_id',
  'escala:ab-seed',
  'escala:ab-exposures',
  'escala:promoProActive',
  'escala:weekly-topics-admin',
];

const shouldKeep = (key: string): boolean =>
  KEEP_PREFIXES.some((p) => key === p || key.startsWith(`${p}:`));

export function resetUserDataStorage(): void {
  try {
    if (window.localStorage.getItem(RESET_FLAG)) return;

    const toRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith('escala:') && !shouldKeep(key)) {
        toRemove.push(key);
      }
    }
    toRemove.forEach((key) => window.localStorage.removeItem(key));

    window.localStorage.setItem(RESET_FLAG, '1');
  } catch {
    // localStorage no disponible (modo privado restrictivo, SSR, tests) — ignorar.
  }
}
