const DIAGNOSTIC_KEY = 'escala:latestDiagnosticResult:v1';
const GUEST_WORKSHOP_KEY = 'escala:guestWorkshop:v1';
const USER_PROFILE_KEY = 'escala:userProfile:v1';

export interface GuestWorkshopProgress {
  moduleId: string;
  lessonId: string;
  response: string;
  completed: boolean;
  updatedAt: string;
}

export const getDiagnosticStorageKey = (userId?: string | null) =>
  `${DIAGNOSTIC_KEY}:${userId || 'anonymous'}`;

export const readUserDiagnostic = <T,>(userId?: string | null): T | null => {
  try {
    const raw = window.localStorage.getItem(getDiagnosticStorageKey(userId));
    return raw ? JSON.parse(raw) as T : null;
  } catch (error) {
    console.warn('No se pudo leer el diagnóstico local del usuario', error);
    return null;
  }
};

export const writeUserDiagnostic = (userId: string | null | undefined, value: unknown) => {
  try {
    window.localStorage.setItem(getDiagnosticStorageKey(userId), JSON.stringify(value));
  } catch (error) {
    console.warn('No se pudo guardar el diagnóstico local del usuario', error);
  }
};

export const removeUserDiagnostic = (userId?: string | null) => {
  try {
    window.localStorage.removeItem(getDiagnosticStorageKey(userId));
  } catch (error) {
    console.warn('No se pudo limpiar el diagnóstico local del usuario', error);
  }
};

export const readGuestWorkshopProgress = (): GuestWorkshopProgress | null => {
  try {
    const raw = window.localStorage.getItem(GUEST_WORKSHOP_KEY);
    return raw ? JSON.parse(raw) as GuestWorkshopProgress : null;
  } catch (error) {
    console.warn('No se pudo leer el avance del taller visitante', error);
    return null;
  }
};

export const writeGuestWorkshopProgress = (progress: GuestWorkshopProgress) => {
  try {
    window.localStorage.setItem(GUEST_WORKSHOP_KEY, JSON.stringify(progress));
  } catch (error) {
    console.warn('No se pudo guardar el avance del taller visitante', error);
  }
};

/* ── Perfil de negocio (localStorage compartido, sin scope de usuario) ── */

export interface StoredUserProfile {
  nombre?: string;
  companyName?: string;
  businessType?: string;
  goals?: string;
  description?: string;
  [key: string]: any;
}

export const readUserProfile = <T = StoredUserProfile>(): T => {
  try {
    return JSON.parse(window.localStorage.getItem(USER_PROFILE_KEY) || '{}') as T;
  } catch {
    return {} as T;
  }
};

export const writeUserProfile = (profile: Record<string, any>) => {
  try {
    window.localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // El perfil local es opcional; no debe bloquear el flujo.
  }
};

export const hasUserProfile = (): boolean => {
  try {
    return Boolean(window.localStorage.getItem(USER_PROFILE_KEY));
  } catch {
    return false;
  }
};

/* ── Keys namespaced para taller y reflexión (antes sin prefijo escala:) ── */

export const workshopStorageKey = (lessonId: string) => `escala:workshop:${lessonId}`;
export const workshopAreaDoneStorageKey = (areaId: string) => `escala:workshop-area:${areaId}:done`;
export const reflectionStorageKey = (lessonId: string) => `escala:reflection:${lessonId}`;

/**
 * Importa una key legacy (sin prefijo `escala:`) a la nueva una sola vez.
 * Si la key nueva ya existe, no toca nada.
 */
export const migrateLegacyStorageKey = (nextKey: string, legacyKey: string) => {
  try {
    if (window.localStorage.getItem(nextKey) !== null) return;
    const legacy = window.localStorage.getItem(legacyKey);
    if (legacy === null) return;
    window.localStorage.setItem(nextKey, legacy);
    window.localStorage.removeItem(legacy);
  } catch {
    // Storage puede no estar disponible (modo privado, cuota).
  }
};

/** Migra un grupo de keys que comparten el mismo prefijo base y sufijos. */
export const migrateLegacyKeyGroup = (nextBase: string, legacyBase: string, suffixes: string[] = ['']) => {
  suffixes.forEach((suffix) => migrateLegacyStorageKey(`${nextBase}${suffix}`, `${legacyBase}${suffix}`));
};

/** Indica si hay una ruta de invitado pendiente de restaurar tras autenticarse. */
export const hasPendingGuestReturn = () => {
  try {
    return window.localStorage.getItem('escala:postAuthPath:v1') === '/mi-ruta';
  } catch {
    return false;
  }
};

export const hasSavedGuestJourney = () => Boolean(readUserDiagnostic(null));
