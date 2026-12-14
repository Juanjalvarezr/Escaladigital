import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { writeUserDiagnostic } from '../utils/userScopedStorage';
import { useLearningStore } from '../stores/useLearningStore';
import { DiagnosticResult } from '../services/gemini';

const SECTORS = [
  { id: 'servicios', label: 'Servicios', module: 'sales' },
  { id: 'comercio', label: 'Comercio / retail', module: 'sales' },
  { id: 'agro', label: 'Agro / producción', module: 'operations' },
  { id: 'tech', label: 'Tecnología', module: 'technology' },
  { id: 'educacion', label: 'Educación', module: 'customer' },
  { id: 'salud', label: 'Salud / bienestar', module: 'customer' },
  { id: 'servicios-pro', label: 'Consultoría', module: 'management' },
  { id: 'construccion', label: 'Construcción', module: 'operations' },
];

const CHALLENGES = [
  { id: 'ventas', label: 'Vender más', module: 'sales', phase: 'Ordenar el embudo de ventas' },
  { id: 'caja', label: 'Tener más caja', module: 'finance', phase: 'Controlar flujo de caja y margen' },
  { id: 'clientes', label: 'Retener clientes', module: 'customer', phase: 'Mejorar atención y recompra' },
  { id: 'equipo', label: 'Ordenar el equipo', module: 'talent', phase: 'Clarificar roles y prioridades' },
  { id: 'procesos', label: 'Ahorrar tiempo', module: 'operations', phase: 'Documentar un proceso clave' },
  { id: 'marketing', label: 'Ser más visible', module: 'marketing', phase: 'Afinar mensaje y canales' },
];

interface QuickStartPanelProps {
  onDone?: () => void;
}

const QuickStartPanel: React.FC<QuickStartPanelProps> = ({ onDone }) => {
  const navigate = useNavigate();
  const setBusinessProfile = useLearningStore(state => state.setBusinessProfile);
  const [sector, setSector] = useState<string | null>(null);
  const [challenge, setChallenge] = useState<string | null>(null);
  const [name, setName] = useState('');

  const selectedSector = SECTORS.find(item => item.id === sector);
  const selectedChallenge = CHALLENGES.find(item => item.id === challenge);
  const canContinue = Boolean(selectedSector && selectedChallenge);

  const handleContinue = () => {
    if (!selectedSector || !selectedChallenge) return;

    const moduleId = selectedChallenge.module;
    const diagnostic: DiagnosticResult = {
      businessType: selectedSector.label,
      mainChallenge: selectedChallenge.label,
      generationSource: 'fallback',
      executiveSummary: `Ruta rápida para ${selectedSector.label.toLowerCase()} enfocada en ${selectedChallenge.label.toLowerCase()}.`,
      recommendedModules: [moduleId, selectedSector.module, 'management'].filter((value, index, array) => array.indexOf(value) === index),
      scalabilityRoadmap: [
        {
          phase: selectedChallenge.phase,
          description: `1. Mide la situación actual de "${selectedChallenge.label.toLowerCase()}".\n2. Elige una acción mínima y una persona responsable.\n3. Vuelve a medir en 7 días y compara.`,
          priority: 'high',
          moduleId,
          topics: ['Medición inicial', 'Acción mínima', 'Revisión semanal'],
        },
        {
          phase: 'Documentar y compartir con el equipo',
          description: 'Convierte la acción en una checklist corta y compártela con tu equipo para que todos hagan lo mismo.',
          priority: 'medium',
          moduleId: 'management',
          topics: ['Checklist', 'Equipo', 'Hábito'],
        },
        {
          phase: 'Repetir y mejorar',
          description: 'Repite el ciclo cada semana y guarda el resultado para ver la tendencia.',
          priority: 'medium',
          moduleId,
          topics: ['Rutina', 'Métrica', 'Mejora'],
        },
      ],
      organizationalAreas: {
        sales: 'not_defined',
        finance: 'not_defined',
        marketing: 'not_defined',
        management: 'not_defined',
        operations: 'not_defined',
        talent: 'not_defined',
        technology: 'not_defined',
        customer: 'not_defined',
      },
    };

    writeUserDiagnostic(null, diagnostic);
    setBusinessProfile(name.trim() || 'Mi negocio', selectedSector.label, selectedChallenge.label);
    onDone?.();
    navigate('/mi-ruta');
  };

  return (
    <div id="quick-start" className="mt-8 w-full max-w-2xl rounded-2xl border border-white/15 bg-white/5 p-4 text-left backdrop-blur-lg sm:p-6 scroll-mt-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">Ruta rápida</p>
          <h2 className="text-lg font-bold text-white">3 decisiones, sin formulario largo</h2>
        </div>
        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-bold text-cyan-300">2 min</span>
      </div>

      <div className="mt-5 space-y-5">
        <div>
          <p className="mb-2 text-xs font-bold text-gray-300">1. ¿A qué se dedica tu negocio?</p>
          <div className="flex flex-wrap gap-2">
            {SECTORS.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSector(item.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  sector === item.id
                    ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200'
                    : 'border-white/15 text-gray-300 hover:border-white/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold text-gray-300">2. ¿Qué quieres mejorar primero?</p>
          <div className="flex flex-wrap gap-2">
            {CHALLENGES.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => setChallenge(item.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  challenge === item.id
                    ? 'border-violet-400 bg-violet-400/15 text-violet-200'
                    : 'border-white/15 text-gray-300 hover:border-white/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold text-gray-300">3. Nombre de tu negocio (opcional)</p>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ej: Mi Empresa"
            className="w-full rounded-xl border border-white/15 bg-black/25 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-400"
          />
        </div>

        <button
          type="button"
          disabled={!canContinue}
          onClick={handleContinue}
          className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Ver mi ruta y mi primer taller →
        </button>
      </div>
    </div>
  );
};

export default QuickStartPanel;
