/**
 * Contexto de negocio y adaptación de contenido (Fase C).
 * Funciona con datos completos, parciales o sin datos: nunca bloquea la lección.
 */

export interface BusinessContext {
  businessName: string;
  sector: string;
  mainChallenge: string;
  hasData: boolean;
}

export const EMPTY_CONTEXT: BusinessContext = {
  businessName: 'tu negocio',
  sector: 'tu sector',
  mainChallenge: 'tu principal reto',
  hasData: false
};

export const resolveBusinessContext = (
  input?: Partial<Pick<BusinessContext, 'businessName' | 'sector' | 'mainChallenge'>> | null
): BusinessContext => {
  const businessName = input?.businessName?.trim() || '';
  const sector = input?.sector?.trim() || '';
  const mainChallenge = input?.mainChallenge?.trim() || '';

  return {
    businessName: businessName || EMPTY_CONTEXT.businessName,
    sector: sector || EMPTY_CONTEXT.sector,
    mainChallenge: mainChallenge || EMPTY_CONTEXT.mainChallenge,
    hasData: Boolean(businessName || sector || mainChallenge)
  };
};

/** Reemplaza marcadores {empresa}, {sector}, {reto} (también en mayúsculas). */
export const applyBusinessContext = (text: string | undefined, context: BusinessContext): string => {
  if (!text) return '';
  return text
    .replace(/\{empresa\}/gi, context.businessName)
    .replace(/\{sector\}/gi, context.sector)
    .replace(/\{reto\}/gi, context.mainChallenge);
};

/** Ejemplos concretos por área. Todos usan los marcadores del contexto. */
export const AREA_EXAMPLES: Record<string, string> = {
  sales: 'En {empresa}, antes de enviar una cotización, confirma el problema del cliente y el plazo de decisión. Eso convierte {reto} en una propuesta concreta.',
  finance: 'En {empresa}, separa la facturación del efectivo: revisa cuánto entra realmente este mes y cuántos meses de {sector} puedes sostener sin ventas.',
  marketing: 'En {empresa}, elige un solo canal donde esté tu cliente ideal y mide cuántas consultas llegan por semana. Así atacas {reto} sin gastar de más.',
  management: 'En {empresa}, define máximo 3 prioridades del mes y revisa el avance cada lunes. La claridad evita que {reto} se dispense entre demasiadas tareas.',
  operations: 'En {empresa}, dibuja el flujo de una entrega y marca dónde se acumula el trabajo. Ese cuello de botella explica gran parte de {reto}.',
  talent: 'En {empresa}, escribe el resultado esperado de cada rol antes de contratar. Así {reto} deja de depender de personas que aún no han entrado.',
  technology: 'En {empresa}, conecta una herramienta que ya usas con tu registro de clientes para no copiar datos a mano. Ese ahorro de tiempo impacta directamente {reto}.',
  customer: 'En {empresa}, pide una recomendación justo después de entregar un resultado que el cliente celebró. Es el momento de mayor valor para {reto}.'
};

const DEFAULT_EXAMPLE = 'Aplica este principio a una decisión concreta de {empresa} esta semana y registra qué cambió frente a {reto}.';

export const getAppliedExample = (areaId: string, context: BusinessContext): string => {
  const template = AREA_EXAMPLES[areaId] || DEFAULT_EXAMPLE;
  return applyBusinessContext(template, context);
};

/** Alternativa cuando el usuario marca "No aplica a mi negocio". */
export const getSkipAlternative = (areaId: string, context: BusinessContext): string => {
  const neighbor = areaId === 'finance' ? 'operations' : areaId === 'sales' ? 'customer' : 'management';
  return applyBusinessContext(
    `No descartes el principio: obsérvalo desde ${neighbor} en {empresa}. Elige una decisión pequeña de {sector} donde aplique la misma lógica y registra por qué ${areaId} no aplica hoy a {reto}.`,
    context
  );
};

/** Explicación corta que se muestra al registrar la omisión. */
export const getSkipExplanation = (areaId: string): string =>
  `Registramos que ${areaId} no aplica en este momento. Tu avance no se pierde: la omisión queda visible en Progreso y te sugerimos una alternativa.`;
