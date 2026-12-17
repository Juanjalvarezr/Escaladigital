import React from 'react';
import { useNavigate } from 'react-router-dom';
import QuickStartPanel from '../components/QuickStartPanel';

const QuickStartPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#070B16] text-white flex items-center justify-center p-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between gap-3 mb-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            ← Volver
          </button>
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-bold text-cyan-300">
            2 min · sin cuenta
          </span>
        </div>

        <QuickStartPanel nextPath="/mi-ruta?tab=workshop" />

        <p className="mt-3 text-center text-[11px] text-gray-500 leading-relaxed">
          Puedes practicar sin cuenta. Al terminar, crea cuenta para guardar tu ruta y seguir en otro dispositivo.
        </p>
      </div>
    </div>
  );
};

export default QuickStartPage;