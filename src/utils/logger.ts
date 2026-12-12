/**
 * LogNamespaced: un solo punto de salida para trazas.
 *
 * - `debug`: solo se emite con depuración activada ( desarrollo o
 *   localStorage `escala:debug=1` ). En producción es una operación nula,
 *   así el bundle no arrastra logs de desarrollo.
 * - `warn` / `error`: siempre salen con prefijo `[escala]` para poder
 *   filtrar en consola y en Sentry.
 */

const PREFIX = '[escala]';

const DEBUG_STORAGE_KEY = 'escala:debug:v1';

let debugEnabled: boolean | null = null;

const isDebugEnabled = (): boolean => {
  if (process.env.NODE_ENV !== 'production') return true;
  if (debugEnabled !== null) return debugEnabled;
  try {
    debugEnabled = window.localStorage.getItem(DEBUG_STORAGE_KEY) === '1';
  } catch {
    debugEnabled = false;
  }
  return debugEnabled;
};

/** Activa/desactiva trazas de debug en caliente ( útil para soporte remoto ). */
export const setDebugLogging = (enabled: boolean): void => {
  debugEnabled = enabled;
  try {
    if (enabled) window.localStorage.setItem(DEBUG_STORAGE_KEY, '1');
    else window.localStorage.removeItem(DEBUG_STORAGE_KEY);
  } catch {
    // Sin storage disponible: se mantiene solo en memoria.
  }
};

export const logger = {
  debug: (...args: unknown[]): void => {
    if (isDebugEnabled()) console.log(PREFIX, ...args);
  },
  info: (...args: unknown[]): void => {
    if (isDebugEnabled()) console.info(PREFIX, ...args);
  },
  warn: (...args: unknown[]): void => {
    console.warn(PREFIX, ...args);
  },
  error: (...args: unknown[]): void => {
    console.error(PREFIX, ...args);
  }
};
