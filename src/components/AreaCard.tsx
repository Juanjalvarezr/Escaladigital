import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { BusinessArea, AreaId } from '../types';
import AreaIllustration from './ui/AreaIllustration';
import MasteryGauge from './ui/MasteryGauge';

interface AreaCardProps {
  area: BusinessArea;
  progress: {
    completedLessons: number;
    totalLessons: number;
    completedQuizzes: number;
    totalQuizzes: number;
  };
  onClick: () => void;
  index?: number;
}

const AREA_HEX: Record<AreaId, string> = {
  management: '#3B82F6',
  sales: '#10B981',
  marketing: '#8B5CF6',
  operations: '#F97316',
  finance: '#EAB308',
  technology: '#6366F1',
  talent: '#EC4899',
  customer: '#14B8A6'
};

const AreaCard: React.FC<AreaCardProps> = ({ area, progress, onClick, index = 0 }) => {
  const totalItems = progress.totalLessons + progress.totalQuizzes;
  const completedItems = progress.completedLessons + progress.completedQuizzes;
  const completionPercentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  const hexColor = AREA_HEX[area.id] || '#8B5CF6';

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      className="relative bg-gradient-to-b from-dark-secondary/95 to-dark-secondary/60 backdrop-blur-md border border-gray-800/80 hover:border-violet-500/50 rounded-2xl shadow-lg shadow-black/30 hover:shadow-violet-500/10 hover:shadow-2xl transition-all overflow-hidden group cursor-pointer flex flex-col justify-between"
    >
      {/* Background ambient accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/5 rounded-full blur-2xl pointer-events-none group-hover:bg-violet-600/15 transition-all duration-500" />

      {/* Header */}
      <div>
        <div className={`${area.color} p-4 transition-transform duration-300`}>
          <div className="flex items-center justify-between gap-2">
            <div className="text-white min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm">
                  Pilar {index + 1}
                </span>
                {completionPercentage === 100 && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" /> Completado
                  </span>
                )}
              </div>
              <h3 className="font-extrabold text-lg truncate group-hover:text-white transition-colors">
                {area.name}
              </h3>
              <p className="text-xs opacity-90 line-clamp-2 mt-0.5">{area.description}</p>
            </div>

            <div className="flex-shrink-0 rounded-2xl bg-dark-bg/35 p-1 backdrop-blur-sm border border-white/15">
              <AreaIllustration
                areaId={area.id}
                color={hexColor}
                size={52}
                withBackground={false}
              />
            </div>
          </div>
        </div>

        {/* Radial Mastery + Stats */}
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between gap-3 bg-dark-bg/50 border border-gray-800/80 rounded-xl p-3">
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Maestría del pilar
              </div>
              <div className="mt-1 flex items-center gap-3 text-xs">
                <span className="text-white font-bold">
                  {progress.completedLessons}/{progress.totalLessons} <span className="text-gray-400 font-normal">lecciones</span>
                </span>
                <span className="text-gray-600">•</span>
                <span className="text-white font-bold">
                  {progress.completedQuizzes}/{progress.totalQuizzes} <span className="text-gray-400 font-normal">quiz</span>
                </span>
              </div>
            </div>

            <MasteryGauge
              value={completionPercentage}
              size={52}
              strokeWidth={5}
              color={hexColor}
            />
          </div>

          {/* Format taxonomy indicators */}
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
            <span className="px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
              🎓 Cursos
            </span>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
              🛠️ Talleres
            </span>
            <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
              🧮 Simulador
            </span>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-4 pt-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          aria-label={`${completionPercentage > 0 ? 'Continuar' : 'Comenzar'} pilar ${area.name}`}
          className="w-full group-hover:bg-violet-600 bg-dark-tertiary/80 text-gray-200 group-hover:text-white border border-gray-700/60 group-hover:border-violet-500/80 py-2.5 px-4 rounded-xl transition-all duration-200 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
        >
          <span>{completionPercentage > 0 ? 'Continuar pilar' : 'Explorar pilar'}</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.article>
  );
};

export default AreaCard;
