/**
 * Registro del Service Worker con feature flag (Fase E).
 *
 * Activación:
 *  - build de producción con REACT_APP_ENABLE_PWA=true, o
 *  - runtime: localStorage['escala:pwa-enabled:v1'] = '1' (soporte remoto).
 * En desarrollo nunca se registra para no enmascarar recargas de HMR.
 */

const FLAG_KEY = 'escala:pwa-enabled:v1';

export const isPwaEnabled = (): boolean => {
  if (process.env.NODE_ENV !== 'production') return false;
  if (process.env.REACT_APP_ENABLE_PWA === 'true') return true;
  try {
    return window.localStorage.getItem(FLAG_KEY) === '1';
  } catch {
    return false;
  }
};

export const registerServiceWorker = (): void => {
  if (!isPwaEnabled()) return;
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;

  const base = process.env.PUBLIC_URL || '';
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(`${base}/service-worker.js`, { updateViaCache: 'none' })
      .catch((error) => {
        // La demo sigue funcionando sin SW; solo se pierde navegación offline.
        if (process.env.NODE_ENV !== 'production') console.warn('SW no registrado', error);
      });
  });
};
