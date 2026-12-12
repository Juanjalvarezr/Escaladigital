/** Utilidad pura para mostrar el cambio antes/después de una acción aplicada. */

export interface OutcomeRecord {
  before: string;
  after: string;
  recordedAt: string;
  areaId?: string;
}

const parseNumber = (value: string): number | null => {
  const clean = value.trim().replace(',', '.');
  if (!clean) return null;
  const parsed = Number(clean);
  return Number.isFinite(parsed) ? parsed : null;
};

export interface OutcomeDelta {
  label: string;
  value: number | null;
  direction: 'up' | 'down' | 'flat' | 'text';
}

export const formatDelta = (before: string, after: string): OutcomeDelta => {
  const from = parseNumber(before);
  const to = parseNumber(after);

  if (from === null || to === null) {
    return { label: 'Registrado', value: null, direction: 'text' };
  }

  const difference = Math.round((to - from) * 100) / 100;
  if (difference > 0) return { label: `+${difference}`, value: difference, direction: 'up' };
  if (difference < 0) return { label: String(difference), value: difference, direction: 'down' };
  return { label: 'Sin cambio', value: 0, direction: 'flat' };
};
