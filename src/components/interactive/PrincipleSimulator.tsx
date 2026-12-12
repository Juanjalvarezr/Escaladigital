/**
 * Simulador universal de margen: el mismo principio para cualquier nicho.
 * Solo cambian las etiquetas y los valores iniciales según el preset.
 */

import React, { useMemo, useState } from 'react';
import { SimulatorPreset } from '../../data/simulatorPresets';

interface PrincipleSimulatorProps {
  preset: SimulatorPreset;
  onCompleted: () => void;
}

const money = (value: number) => new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(value);

export const PrincipleSimulator: React.FC<PrincipleSimulatorProps> = ({ preset, onCompleted }) => {
  const [price, setPrice] = useState(preset.price);
  const [cost, setCost] = useState(preset.variableCost);
  const [volume, setVolume] = useState(preset.volume);

  const result = useMemo(() => {
    const contribution = price - cost;
    const margin = price > 0 ? (contribution / price) * 100 : 0;
    return { contribution, margin, monthly: contribution * volume };
  }, [price, cost, volume]);

  const inputClass = 'w-full rounded-xl bg-dark-bg border border-gray-700 px-3 py-2 text-sm text-white outline-none focus:border-electric-blue';

  return (
    <div className="bg-dark-secondary border border-electric-blue/30 rounded-2xl p-6 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold text-electric-blue uppercase tracking-wider">
            Simulador adaptable · {preset.id}
          </span>
          <h3 className="text-lg font-bold text-white mt-1">
            ¿Cuánto aporta cada {preset.unitLabel}?
          </h3>
        </div>
        <span className="text-2xl" aria-hidden="true">🧮</span>
      </div>

      <p className="text-xs text-gray-400">{preset.note}</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="text-xs text-gray-300">
          Precio por {preset.unitLabel}
          <input type="number" min={0} className={`${inputClass} mt-1`} value={price} onChange={e => setPrice(Number(e.target.value) || 0)} />
        </label>
        <label className="text-xs text-gray-300">
          Costo variable por {preset.unitLabel}
          <input type="number" min={0} className={`${inputClass} mt-1`} value={cost} onChange={e => setCost(Number(e.target.value) || 0)} />
        </label>
        <label className="text-xs text-gray-300">
          {preset.unitLabel}s por {preset.periodLabel}
          <input type="number" min={0} className={`${inputClass} mt-1`} value={volume} onChange={e => setVolume(Number(e.target.value) || 0)} />
        </label>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-dark-bg p-3 text-center">
          <div className="text-lg font-black text-emerald-400">{result.margin.toFixed(1)}%</div>
          <div className="text-[10px] text-gray-400">Margen</div>
        </div>
        <div className="rounded-xl bg-dark-bg p-3 text-center">
          <div className="text-lg font-black text-electric-blue">{money(result.contribution)}</div>
          <div className="text-[10px] text-gray-400">Aporte por {preset.unitLabel}</div>
        </div>
        <div className="rounded-xl bg-dark-bg p-3 text-center">
          <div className="text-lg font-black text-violet">{money(result.monthly)}</div>
          <div className="text-[10px] text-gray-400">Aporte {preset.periodLabel}</div>
        </div>
      </div>

      <button
        onClick={onCompleted}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-electric-blue to-violet text-sm font-bold"
      >
        Guardar escenario y continuar →
      </button>
    </div>
  );
};
