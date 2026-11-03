import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { BusinessArea } from '../types';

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

const AreaCard: React.FC<AreaCardProps> = ({ area, progress, onClick, index = 0 }) => {
  const totalItems = progress.totalLessons + progress.totalQuizzes;
  const completedItems = progress.completedLessons + progress.completedQuizzes;
  const completionPercentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  const getProgressColor = () => {
    if (completionPercentage >= 75) return 'from-emerald-500 to-teal-400';
    if (completionPercentage >= 50) return 'from-blue-500 to-indigo-500';
    if (completionPercentage >= 25) return 'from-amber-500 to-orange-400';
    return 'from-gray-600 to-gray-500';
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      className="relative bg-gradient-to-b from-dark-secondary/90 to-dark-secondary/50 backdrop-blur-md border border-gray-800/80 hover:border-violet-500/50 rounded-2xl shadow-lg shadow-black/30 hover:shadow-violet-500/10 hover:shadow-2xl transition-all overflow-hidden group cursor-pointer flex flex-col justify-between"
    >
      {/* Background ambient accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/5 rounded-full blur-2xl pointer-events-none group-hover:bg-violet-600/15 transition-all duration-500" />

      {/* Header */}
      <div>
        <div className={`${area.color} p-4 transition-transform duration-300`}>
          <div className="flex items-center justify-between">
            <div className="text-white min-w-0 pr-2">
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
              <h3 className="font-extrabold text-lg truncate group-hover:text-white transition-colors">{area.name}</h3>
              <p className="text-xs opacity-90 line-clamp-2 mt-0.5">{area.description}</p>
            </div>
            <motion.div
              whileHover={{ rotate: 10, scale: 1.15 }}
              className="text-white text-3xl flex-shrink-0 p-2.5 rounded-2xl bg-white/10 backdrop-blur-md shadow-inner"
              aria-hidden="true"
            >
              {area.icon}
            </motion.div>
          </div>
        </div>

        {/* Progress & Stats */}
        <div className="p-4 space-y-4">
          <div>
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="text-gray-400 font-medium">Dominio de área</span>
              <span className="text-white font-bold bg-dark-bg/80 px-2 py-0.5 rounded-md border border-gray-800">
                {completionPercentage}%
              </span>
            </div>
            <div className="w-full bg-dark-bg rounded-full h-2.5 border border-gray-800/80 p-0.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.05 + 0.2 }}
                className={`h-full rounded-full bg-gradient-to-r ${getProgressColor()}`}
                role="progressbar"
                aria-valuenow={completionPercentage}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-dark-bg/60 border border-gray-800/60 rounded-xl p-2.5">
              <div className="text-gray-400 text-[11px]">Lecciones</div>
              <div className="font-bold text-white text-sm mt-0.5">
                {progress.completedLessons} <span className="text-gray-500 text-xs font-normal">/ {progress.totalLessons}</span>
              </div>
            </div>
            <div className="bg-dark-bg/60 border border-gray-800/60 rounded-xl p-2.5">
              <div className="text-gray-400 text-[11px]">Quizzes</div>
              <div className="font-bold text-white text-sm mt-0.5">
                {progress.completedQuizzes} <span className="text-gray-500 text-xs font-normal">/ {progress.totalQuizzes}</span>
              </div>
            </div>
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
          <span>{completionPercentage > 0 ? 'Continuar pilar' : 'Comenzar pilar'}</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.article>
  );
};

export default AreaCard;
