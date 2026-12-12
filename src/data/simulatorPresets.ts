/**
 * Presets de simuladores por nicho (Fase de mejora 4).
 * Un solo motor, etiquetas distintas: sirve para ~20 nichos sin crear
 * un simulador por industria.
 */

export interface SimulatorPreset {
  id: string;
  /** Nombre de la unidad económica en ese nicho. */
  unitLabel: string;
  /** Unidad de tiempo para el volumen. */
  periodLabel: string;
  price: number;
  variableCost: number;
  volume: number;
  note: string;
}

export const GENERIC_PRESET: SimulatorPreset = {
  id: 'generic',
  unitLabel: 'unidad',
  periodLabel: 'mes',
  price: 100,
  variableCost: 40,
  volume: 50,
  note: 'Ejemplo genérico. Cambia los valores por los de tu negocio.'
};

const PRESET_LIST: Array<{ keys: string[]; preset: SimulatorPreset }> = [
  {
    keys: ['restaurante', 'cafeter', 'café', 'gastronom', 'comida', 'food'],
    preset: { id: 'food', unitLabel: 'plato', periodLabel: 'mes', price: 28000, variableCost: 9000, volume: 900, note: 'Precio por plato y platos servidos al mes.' }
  },
  {
    keys: ['tienda', 'retail', 'ecommerce', 'e-commerce', 'comercio', 'venta al por menor', 'dropshipping'],
    preset: { id: 'retail', unitLabel: 'pedido', periodLabel: 'mes', price: 85000, variableCost: 42000, volume: 300, note: 'Ticket promedio y pedidos entregados al mes.' }
  },
  {
    keys: ['servicio', 'consultoria', 'consultoría', 'agencia', 'profesional', 'freelance', 'abogac', 'contabilidad'],
    preset: { id: 'services', unitLabel: 'hora facturable', periodLabel: 'mes', price: 120000, variableCost: 20000, volume: 80, note: 'Tarifa por hora y horas facturadas al mes.' }
  },
  {
    keys: ['saas', 'software', 'tecnolog', 'app', 'plataforma digital'],
    preset: { id: 'saas', unitLabel: 'cuenta activa', periodLabel: 'mes', price: 49000, variableCost: 6000, volume: 120, note: 'Precio mensual por cuenta y cuentas activas.' }
  },
  {
    keys: ['salud', 'clínica', 'clinica', 'consultorio', 'odontolog', 'terapia', 'medic'],
    preset: { id: 'health', unitLabel: 'consulta', periodLabel: 'mes', price: 150000, variableCost: 30000, volume: 120, note: 'Precio por consulta y consultas atendidas al mes.' }
  },
  {
    keys: ['educacion', 'educación', 'colegio', 'academia', 'curso', 'taller', 'formacion', 'formación'],
    preset: { id: 'education', unitLabel: 'alumno', periodLabel: 'mes', price: 180000, variableCost: 35000, volume: 60, note: 'Precio por alumno y alumnos activos al mes.' }
  },
  {
    keys: ['construccion', 'construcción', 'construct', 'obra', 'arquitect', 'ingenier'],
    preset: { id: 'construction', unitLabel: 'proyecto', periodLabel: 'año', price: 8500000, variableCost: 5200000, volume: 6, note: 'Valor por proyecto y proyectos entregados al año.' }
  },
  {
    keys: ['logistica', 'logística', 'transporte', 'mensajer', 'distribuc'],
    preset: { id: 'logistics', unitLabel: 'envío', periodLabel: 'mes', price: 25000, variableCost: 14000, volume: 1200, note: 'Precio por envío y envíos realizados al mes.' }
  },
  {
    keys: ['belleza', 'salón', 'salon', 'spa', 'estética', 'estetica', 'barber'],
    preset: { id: 'beauty', unitLabel: 'sesión', periodLabel: 'mes', price: 90000, variableCost: 22000, volume: 180, note: 'Precio por sesión y sesiones realizadas al mes.' }
  },
  {
    keys: ['agro', 'agricultura', 'ganader', 'caficult', 'cultivo'],
    preset: { id: 'agro', unitLabel: 'hectárea', periodLabel: 'cosecha', price: 2200000, variableCost: 950000, volume: 12, note: 'Ingreso por hectárea y hectáreas en cosecha.' }
  },
  {
    keys: ['finanzas', 'banco', 'seguro', 'inversion', 'inversión'],
    preset: { id: 'finance', unitLabel: 'póliza', periodLabel: 'mes', price: 320000, variableCost: 45000, volume: 40, note: 'Prima promedia y pólizas activas al mes.' }
  },
  {
    keys: ['turismo', 'hotel', 'hostal', 'hospedaje', 'viaje'],
    preset: { id: 'tourism', unitLabel: 'huésped', periodLabel: 'mes', price: 220000, variableCost: 70000, volume: 150, note: 'Precio por huésped y huéspedes al mes.' }
  }
];

/** Resuelve el preset por palabras clave del sector declarado por el usuario. */
export const resolveSimulatorPreset = (sector?: string | null): SimulatorPreset => {
  const normalized = (sector || '').toLowerCase().trim();
  if (!normalized) return GENERIC_PRESET;

  const match = PRESET_LIST.find(entry => entry.keys.some(key => normalized.includes(key)));
  return match ? match.preset : GENERIC_PRESET;
};

export const SIMULATOR_PRESET_COUNT = PRESET_LIST.length;
