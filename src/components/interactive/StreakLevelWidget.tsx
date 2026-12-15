import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, Zap } from 'lucide-react';
import { useLearningStore } from '../../stores/useLearningStore';

interface StreakLevelWidgetProps {
  onOpenDailyChallenge?: () => void;
}

/**
 * Componente vivo de Racha & Nivel estilo Duolingo:
 * Llama animada con partículas flotantes, barra de XP neón reactiva
 * y mensaje de refuerzo positivo.
 */
export const StreakLevelWidget: React.FC<StreakLevelWidgetProps> = ({
  onOpenDailyChallenge
}) => {
  const { xp, streakDays, freezeDaysAvailable, businessLevel, dailyChallengeCompleted } = useLearningStore();
  const [xpPulse, setXpPulse] = useState(false);

  useEffect(() => {
    if (xp <= 0) return;
    setXpPulse(true);
    const t = window.setTimeout(() => setXpPulse(false), 900);
    return () => window.clearTimeout(t);
  }, [xp]);

  const currentFloor = Math.max(0, businessLevel.nextLevelXp - 500);
  const span = Math.max(100, businessLevel.nextLevelXp - currentFloor);
  const levelPct = Math.min(100, Math.max(6, Math.round(((xp - currentFloor) / span) * 100)));
  const xpRemaining = Math.max(0, businessLevel.nextLevelXp - xp);

  const motivationalCopy =
    streakDays >= 7
      ? '¡Imparable! Tu constancia semanal multiplica la ejecución del equipo.'
      : streakDays >= 3
      ? `¡Racha de ${streakDays} días! Los negocios que practican a diario crecen 3x más rápido.`
      : dailyChallengeCompleted
      ? '¡Primer reto del día completado! Mantén el ritmo mañana.'
      : 'Completa 1 lección o reto hoy para encender tu racha diaria.';

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      aria-label="Racha diaria y nivel empresarial"
      className="relative overflow-hidden rounded-2xl border border-gray-800/90 bg-gradient-to-r from-dark-secondary via-dark-tertiary/70 to-dark-secondary p-4 sm:p-5 shadow-xl"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-violet-600/15 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Left: Live Flame Streak */}
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-500/20 to-orange-600/10 shadow-inner">
            <motion.div
              animate={
                streakDays > 0
                  ? { scale: [1, 1.14, 1], rotate: [-3, 3, -3] }
                  : { scale: 1 }
              }
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Flame
                className={`h-7 w-7 ${
                  streakDays > 0 ? 'text-amber-400 fill-amber-400/40' : 'text-gray-500'
                }`}
              />
            </motion.div>

            {/* Floating spark particles when streak active */}
            {streakDays > 0 && (
              <>
                <motion.span
                  className="absolute h-1.5 w-1.5 rounded-full bg-amber-300"
                  animate={{ y: [-4, -18], x: [-4, -8], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.span
                  className="absolute h-1 w-1 rounded-full bg-orange-400"
                  animate={{ y: [-2, -16], x: [5, 9], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.9, repeat: Infinity, delay: 0.6, ease: 'easeOut' }}
                />
              </>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base sm:text-lg font-black text-white">
                {streakDays} {streakDays === 1 ? 'día' : 'días'} de racha
              </span>
              {dailyChallengeCompleted ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  <Sparkles className="h-3 w-3" /> Hoy asegurado
                </span>
              ) : (
                <>
                  {freezeDaysAvailable > 0 && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300"
                      title="Días de congelador: protegen tu racha si no practicas"
                    >
                      🧊 ×{freezeDaysAvailable}
                    </span>
                  )}
                  {onOpenDailyChallenge && (
                    <button
                      type="button"
                      onClick={onOpenDailyChallenge}
                      className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-200 hover:bg-amber-500/25 transition-colors"
                    >
                      <Zap className="h-3 w-3" /> Activar reto de hoy
                    </button>
                  )}
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-gray-300 leading-snug">
              {motivationalCopy}
            </p>
          </div>
        </div>

        {/* Right: Reactive XP Level Bar */}
        <motion.div
          animate={xpPulse ? { scale: [1, 1.03, 1] } : { scale: 1 }}
          transition={{ duration: 0.35 }}
          className="w-full md:w-80 rounded-2xl border border-gray-800 bg-dark-bg/75 p-3.5"
        >
          <div className="flex items-center justify-between text-xs mb-2">
            <div className="flex items-center gap-1.5 font-bold text-white">
              <span aria-hidden="true">{businessLevel.badge}</span>
              <span>{businessLevel.title}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.span
                key={xp}
                initial={{ opacity: 0.5, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-black text-electric-blue tabular-nums"
              >
                {xp} XP
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-dark-secondary border border-gray-800 p-0.5">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-electric-blue via-violet to-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: `${levelPct}%` }}
              transition={{ type: 'spring', stiffness: 90, damping: 18 }}
              style={{
                boxShadow: '0 0 12px rgba(139, 92, 246, 0.55)'
              }}
            />
          </div>

          <div className="mt-1.5 flex justify-between text-[10px] text-gray-400">
            <span>Progreso de nivel</span>
            <span>Faltan {xpRemaining} XP para el siguiente nivel</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default StreakLevelWidget;
