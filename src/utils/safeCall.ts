/**
 * Ejecución defensiva de llamadas críticas ( Supabase, red, timers ).
 *
 * - `safeCall`: timeout + reintentos + log estructurado. Lanza el último error.
 * - `safeCallSoft`: nunca lanza; devuelve `{ ok, value | error }`.
 *
 * Regla del proyecto: ninguna promesa crítica puede dejar la UI en estado
 * infinito ni tragar la causa raíz sin dejar rastro.
 */

export interface SafeCallOptions {
  /** Tiempo máximo por intento. Default 12000 ms. */
  timeoutMs?: number;
  /** Reintentos adicionales después del primer intento. Default 1. */
  retries?: number;
  /** Delay base entre reintentos ( backoff lineal ). Default 400 ms. */
  retryDelayMs?: number;
  /** Etiqueta para el log ( p. ej. 'auth.getSession' ). */
  label?: string;
  /** Hook opcional por reintento ( intento, error ). */
  onRetry?: (attempt: number, error: unknown) => void;
}

const defaultTimeout = (label?: string): number => {
  if (!label) return 12000;
  if (label.includes('auth')) return 15000;
  if (label.includes('gemini') || label.includes('ai')) return 30000;
  return 12000;
};

const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

const isTimeoutError = (error: unknown, message?: string): boolean =>
  error instanceof Error && (error.name === 'TimeoutError' || Boolean(message && error.message.includes(message)));

/**
 * Timeout real sobre la promesa. La promesa subyacente sigue viva si el
 * provider no soporta abort; el caller deja de esperarla.
 */
export const withTimeout = async <T,>(
  promise: Promise<T>,
  ms: number,
  message = 'Tiempo de espera agotado'
): Promise<T> => {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<T>((_, reject) => {
    timeoutId = setTimeout(() => {
      const error = new Error(message);
      error.name = 'TimeoutError';
      reject(error);
    }, ms);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
};

export async function safeCall<T>(fn: () => Promise<T>, options: SafeCallOptions = {}): Promise<T> {
  const { timeoutMs, retries = 1, retryDelayMs = 400, label = 'safeCall', onRetry } = options;
  const limit = timeoutMs ?? defaultTimeout(label);

  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await withTimeout(fn(), limit, `Timeout en ${label}`);
    } catch (error) {
      lastError = error;
      if (attempt < retries && !isTimeoutError(error)) {
        onRetry?.(attempt + 1, error);
        // Solo se reintenta errores transitorios; los de validación no ganan nada.
        const message = error instanceof Error ? error.message : String(error);
        if (/invalid|unauthorized|forbidden|42501|PGRST/i.test(message)) break;
      }
      if (attempt < retries) {
        onRetry?.(attempt + 1, error);
        await sleep(retryDelayMs * (attempt + 1));
      }
    }
  }

  throw lastError;
}

export type SoftResult<T> = { ok: true; value: T } | { ok: false; error: string; cause?: unknown };

/** Variante que nunca lanza: para tracking y persistencia secundaria. */
export async function safeCallSoft<T>(fn: () => Promise<T>, options: SafeCallOptions = {}): Promise<SoftResult<T>> {
  try {
    const value = await safeCall(fn, options);
    return { ok: true, value };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
      cause: error
    };
  }
}
