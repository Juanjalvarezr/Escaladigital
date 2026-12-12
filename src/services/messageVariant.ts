/**
 * A/B simple de mensajes por área (Fase D).
 * Asignación determinista por dispositivo; sin servicios externos.
 */

import { logger } from '../utils/logger';

const SEED_KEY = 'escala:ab-seed:v1';
const EXPOSURE_KEY = 'escala:ab-exposures:v1';

export const MESSAGE_VARIANTS: Record<string, { A: string; B: string }> = {
  sales: {
    A: 'Cierra más ventas sin depender de la improvisación.',
    B: 'Convierte cada conversación en una oportunidad medible.'
  },
  finance: {
    A: 'Toma decisiones con caja real, no con cifras en papel.',
    B: 'Descubre cuánto tiempo puede sobrevivir tu negocio sin ventas.'
  },
  marketing: {
    A: 'Llega a más clientes ideales sin subir tu presupuesto.',
    B: 'Publica contenido que atrae prospectos listos para comprar.'
  },
  management: {
    A: 'Deja de ser el cuello de botella de tu empresa.',
    B: 'Define 3 prioridades y recupera tu tiempo de liderazgo.'
  },
  operations: {
    A: 'Entrega más rápido con el mismo equipo.',
    B: 'Encuentra el paso que frena todas tus entregas.'
  },
  talent: {
    A: 'Contrata mejor y retén al talento clave.',
    B: 'Define resultados claros antes de abrir una vacante.'
  },
  technology: {
    A: 'Conecta tus herramientas y deja de copiar datos.',
    B: 'Automatiza lo repetitivo con lo que ya usas.'
  },
  customer: {
    A: 'Retén clientes y convierte quejas en lealtad.',
    B: 'Pide recomendaciones en el momento exacto.'
  }
};

export const DEFAULT_VARIANTS = {
  A: 'Aprende a aplicar este principio en tu negocio esta semana.',
  B: 'Convierte este conocimiento en una acción medible hoy.'
};

const getSeed = (): string => {
  try {
    let seed = window.localStorage.getItem(SEED_KEY);
    if (!seed) {
      seed = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      window.localStorage.setItem(SEED_KEY, seed);
    }
    return seed;
  } catch {
    return 'demo-seed';
  }
};

export const rotateSeed = (): string => {
  const next = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  try {
    window.localStorage.setItem(SEED_KEY, next);
  } catch {
    // ignore
  }
  return next;
};

export interface MessageVariant {
  variant: 'A' | 'B';
  message: string;
  areaId: string;
}

export const getMessageVariant = (areaId: string): MessageVariant => {
  const seed = getSeed();
  const hash = Array.from(`${seed}:${areaId}`).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const variant: 'A' | 'B' = hash % 2 === 0 ? 'A' : 'B';
  const options = MESSAGE_VARIANTS[areaId] || DEFAULT_VARIANTS;
  const message = options[variant];

  try {
    const exposures = JSON.parse(window.localStorage.getItem(EXPOSURE_KEY) || '{}');
    const key = `${areaId}:${variant}`;
    exposures[key] = (exposures[key] || 0) + 1;
    window.localStorage.setItem(EXPOSURE_KEY, JSON.stringify(exposures));
  } catch (error) {
    logger.warn('No se pudo registrar exposición A/B', error);
  }

  return { variant, message, areaId };
};

export const getExposureReport = (): Record<string, number> => {
  try {
    return JSON.parse(window.localStorage.getItem(EXPOSURE_KEY) || '{}');
  } catch {
    return {};
  }
};
