import React, { useMemo, useState } from 'react';

type Option = { id: string; label: string };

const ROLES: Option[] = [
  { id: 'owner', label: 'Dueño/a' },
  { id: 'manager', label: 'Gerente' },
  { id: 'leader', label: 'Líder de área' },
  { id: 'operator', label: 'Equipo operativo' },
];

const TIME: Option[] = [
  { id: '15', label: '15 min' },
  { id: '30', label: '30 min' },
  { id: '60', label: '1 hora' },
];

const BOTTLENECKS: Record<string, Option[]> = {
  sales: [
    { id: 'leads', label: 'Pocos contactos nuevos' },
    { id: 'followup', label: 'Se pierde el seguimiento' },
    { id: 'price', label: 'El precio frena la venta' },
    { id: 'close', label: 'No se cierra la venta' },
  ],
  finance: [
    { id: 'cash', label: 'No sé cuánto efectivo hay' },
    { id: 'margin', label: 'No conozco mi margen real' },
    { id: 'debt', label: 'Cobranza pendiente' },
    { id: 'cost', label: 'Costos desordenados' },
  ],
  marketing: [
    { id: 'visibility', label: 'Poco visible' },
    { id: 'message', label: 'Mensaje confuso' },
    { id: 'content', label: 'No produzco contenido' },
    { id: 'proof', label: 'Sin pruebas sociales' },
  ],
  management: [
    { id: 'priority', label: 'Prioridades cambiantes' },
    { id: 'meeting', label: 'Reuniones sin decisión' },
    { id: 'metric', label: 'Sin métricas claras' },
    { id: 'delegation', label: 'Todo depende de mí' },
  ],
  operations: [
    { id: 'rework', label: 'Retrabajo frecuente' },
    { id: 'delay', label: 'Entregas tardías' },
    { id: 'process', label: 'Procesos sin documentar' },
    { id: 'quality', label: 'Calidad inconsistente' },
  ],
  talent: [
    { id: 'role', label: 'Roles poco claros' },
    { id: 'onboarding', label: 'Onboarding lento' },
    { id: 'retention', label: 'Rotación alta' },
    { id: 'feedback', label: 'Sin feedback periódico' },
  ],
  technology: [
    { id: 'manual', label: 'Tareas manuales' },
    { id: 'tool', label: 'Herramientas dispersas' },
    { id: 'data', label: 'Datos sin centralizar' },
    { id: 'automation', label: 'Sin automatizaciones' },
  ],
  customer: [
    { id: 'response', label: 'Respuesta lenta' },
    { id: 'complaint', label: 'Quejas repetidas' },
    { id: 'followup', label: 'No se hace seguimiento' },
    { id: 'loyalty', label: 'Poca recompra' },
  ],
};

const EXAMPLES: Record<string, string> = {
  sales: 'Un equipo de 4 vendedores pasó de seguimiento informal a una tabla única de oportunidades; en 3 semanas visiblemente supo qué contactos estaban activos y cuáles se enfriaron.',
  finance: 'Una empresa de servicios ordenó sus costos en una hoja semanal y descubrió que su producto más vendido tenía el margen más bajo; cambió el precio y recuperó efectivo.',
  marketing: 'Un negocio local cambió el mensaje genérico por un caso concreto de cliente y duplicó las consultas entrantes en un mes.',
  management: 'Una PYME sustituyó la reunión semanal larga por 15 minutos de métricas y decisiones; el equipo dejó de reabrir temas resueltos.',
  operations: 'Al documentar un solo proceso crítico, una empresa redujo el retrabajo y liberó horas cada semana.',
  talent: 'Con una checklist de ingreso de 30 días, un equipo nuevo alcanzó su primera entrega útil antes de la segunda semana.',
  technology: 'Automatizar un reporte repetitivo liberó 3 horas semanales y eliminó errores de copia manual.',
  customer: 'Un negocio concentró sus canales de atención en una bandeja compartida y bajó el tiempo de respuesta de horas a minutos.',
};

const DEFAULT_BOTTLENECKS = BOTTLENECKS.management;

interface QuickWorkshopProps {
  areaId: string;
  onSummaryChange?: (summary: string) => void;
}

const QuickWorkshop: React.FC<QuickWorkshopProps> = ({ areaId, onSummaryChange }) => {
  const [role, setRole] = useState('owner');
  const [bottleneck, setBottleneck] = useState<string | null>(null);
  const [time, setTime] = useState('15');

  const options = BOTTLENECKS[areaId] || DEFAULT_BOTTLENECKS;
  const selected = options.find(option => option.id === bottleneck);

  const plan = useMemo(() => {
    if (!selected) return [];
    return [
      `Diagnóstico rápido: revisa durante ${time} min dónde aparece "${selected.label.toLowerCase()}".`,
      `Acción mínima: elige UNA persona responsable y un solo cambio para esta semana.`,
      `Medición: anota el número actual antes de aplicar y vuelve a medir en 7 días.`,
    ];
  }, [selected, time]);

  const handleBottleneck = (id: string) => {
    setBottleneck(id);
    const label = options.find(option => option.id === id)?.label || '';
    onSummaryChange?.(`Rol: ${ROLES.find(r => r.id === role)?.label}. Fuga principal: ${label}. Tiempo: ${time} min.`);
  };

  return (
    <div className="rounded-2xl border border-electric-blue/25 bg-dark-bg/70 p-5 space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-electric-blue">Paso 1 · ¿Quién estás?</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {ROLES.map(option => (
            <button
              key={option.id}
              type="button"
              onClick={() => setRole(option.id)}
              className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                role === option.id
                  ? 'border-electric-blue bg-electric-blue/15 text-electric-blue'
                  : 'border-gray-700 text-gray-400 hover:border-gray-500'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-electric-blue">Paso 2 · ¿Qué te está frenando?</p>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {options.map(option => (
            <button
              key={option.id}
              type="button"
              onClick={() => handleBottleneck(option.id)}
              className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                bottleneck === option.id
                  ? 'border-violet bg-violet/15 text-white'
                  : 'border-gray-800 bg-dark-secondary/60 text-gray-300 hover:border-violet/40'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-electric-blue">Paso 3 · ¿Cuánto tiempo tienes?</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {TIME.map(option => (
            <button
              key={option.id}
              type="button"
              onClick={() => { setTime(option.id); if (bottleneck) onSummaryChange?.(`Rol: ${ROLES.find(r => r.id === role)?.label}. Fuga principal: ${selected?.label}. Tiempo: ${option.label}.`); }}
              className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                time === option.id
                  ? 'border-electric-blue bg-electric-blue/15 text-electric-blue'
                  : 'border-gray-700 text-gray-400 hover:border-gray-500'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-3">
          <p className="text-xs font-bold text-emerald-300">Tu plan de {time} minutos</p>
          <ol className="space-y-2">
            {plan.map((step, index) => (
              <li key={index} className="flex gap-2 text-xs text-gray-200">
                <span className="font-black text-emerald-400">{index + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="border-t border-emerald-500/20 pt-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">Caso representativo</p>
            <p className="mt-1 text-xs text-gray-300 leading-relaxed">{EXAMPLES[areaId] || EXAMPLES.management}</p>
            <p className="mt-1 text-[10px] text-gray-500">Ejemplo ilustrativo, no un testimonio identificado.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickWorkshop;
