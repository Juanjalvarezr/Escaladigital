import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BUSINESS_AREAS, MODULE_CATALOG } from '../types';
import { motion } from 'framer-motion';
import { ChevronRight, Layers } from 'lucide-react';
import Breadcrumbs from '../components/ui/Breadcrumbs';

const ModulesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-bg text-white pb-20 pt-4 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="mb-5">
          <Breadcrumbs items={[{ label: 'Pilares' }]} className="mb-2" />
          <h1 className="text-2xl font-bold mb-1">Pilares de Escalamiento</h1>
          <p className="text-gray-400 text-sm">8 áreas · 3 fases cada una · elige por dónde empezar</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {BUSINESS_AREAS.map((area, idx) => {
            const moduleCount = MODULE_CATALOG[area.id]?.length || 0;
            return (
              <motion.button
                key={area.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                onClick={() => navigate(`/area/${area.id}`)}
                className="group flex items-center gap-3 bg-dark-secondary border border-gray-800 rounded-xl p-3.5 text-left hover:border-gray-600 hover:bg-dark-tertiary/60 transition-all active:scale-[0.98]"
              >
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ backgroundColor: `${area.color}1A` }}
                >
                  {area.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-white text-sm truncate">{area.name}</h3>
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-gray-500 flex-shrink-0">
                      <Layers className="w-3 h-3" />
                      {moduleCount} fases
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 truncate mt-0.5">{area.description}</p>
                  {/* Indicador de fases */}
                  <div className="flex gap-1 mt-2">
                    {Array.from({ length: moduleCount }).map((_, i) => (
                      <div
                        key={i}
                        className="h-1 flex-1 rounded-full"
                        style={{ backgroundColor: `${area.color}55` }}
                      />
                    ))}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-electric-blue group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ModulesPage;
