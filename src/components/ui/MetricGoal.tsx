/**
 * Meta medible con progreso (Fase C).
 * Si no hay meta numérica, muestra la métrica cualitativa del pilar.
 */

import React, { useState } from 'react';
import { useLearningStore } from '../../stores/useLearningStore';
import { formatDelta } from '../../utils/outcomes';

interface MetricGoalProps {
  metric: string;
  unit?: string;
  target?: number;
  current?: number;
  note?: string;
  /** Si se indica, permite registrar antes/después y persistence el resultado. */
  recordKey?: string;
  areaId?: string;
}

export const MetricGoal: React.FC<MetricGoalProps> = ({ metric, unit, target, current = 0, note, recordKey, areaId }) => {
  const [before, setBefore] = useState('');
  const [after, setAfter] = useState('');
  const outcomes = useLearningStore(state => state.outcomes);
  const recordOutcome = useLearningStore(state => state.recordOutcome);
  const recorded = recordKey ? outcomes[recordKey] : undefined;
  const hasNumericTarget = typeof target === 'number' && target > 0;
  const percent = hasNumericTarget ? Math.min(100, Math.max(0, Math.round((current / (target as number)) * 100))) : 0;

  return (
    <div className="bg-dark-secondary border border-emerald-400/30 rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3 mb-1">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Meta medible</span>
        <span className="text-lg" aria-hidden="true">📊</span>
      </div>
      <h4 className="text-sm font-bold text-white">{metric}</h4>

      {hasNumericTarget ? (
        <>
          <div className="flex items-center justify-between text-xs text-gray-400 mt-3 mb-1">
            <span>{current} {unit}</span>
            <span>Objetivo: {target} {unit}</span>
          </div>
          <div className="h-2.5 rounded-full bg-dark-bg overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 to-electric-blue transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="text-[11px] text-gray-500 mt-1 text-right">{percent}% de la meta</div>
        </>
      ) : (
        <p className="text-xs text-gray-300 mt-2 leading-relaxed">
          Registra un número antes y después de aplicar esta lección. Lo que no se mide no se puede mejorar.
        </p>
      )}

      {note && <p className="text-[11px] text-gray-500 mt-2">{note}</p>}

      {recordKey && (
        <div className="mt-3 pt-3 border-t border-gray-800">
          {recorded ? (
            <div className="rounded-xl bg-dark-bg p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider">Resultado registrado</span>
                <span className="text-xs font-black text-emerald-400">{formatDelta(recorded.before, recorded.after).label}</span>
              </div>
              <div className="text-xs text-gray-200 mt-1">
                Antes: {recorded.before} → Después: {recorded.after}
              </div>
              <div className="text-[10px] text-gray-500 mt-1">
                {new Date(recorded.recordedAt).toLocaleDateString('es', { day: '2-digit', month: 'short' })}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider">Registra tu resultado real</div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  className="w-full rounded-lg bg-dark-bg border border-gray-700 px-2 py-1.5 text-xs text-white"
                  placeholder="Antes"
                  value={before}
                  onChange={e => setBefore(e.target.value)}
                />
                <input
                  className="w-full rounded-lg bg-dark-bg border border-gray-700 px-2 py-1.5 text-xs text-white"
                  placeholder="Después"
                  value={after}
                  onChange={e => setAfter(e.target.value)}
                />
              </div>
              <button
                onClick={() => recordOutcome(recordKey, before, after, areaId || recordKey.split(':')[0])}
                disabled={!before.trim() || !after.trim()}
                className="w-full py-2 rounded-lg border border-emerald-500/50 text-emerald-300 text-[11px] font-bold disabled:opacity-40"
              >
                Guardar resultado (+40 XP)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
