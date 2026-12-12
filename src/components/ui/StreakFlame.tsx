import React from 'react';
import { motion } from 'framer-motion';

interface StreakFlameProps {
  /** Días de racha actuales. */
  days: number;
  /** Muestra el número junto a la llama. */
  showCount?: boolean;
  /** Mensaje de refuerzo al completar la primera acción del día. */
  message?: string | null;
  className?: string;
}

/** Partículas deterministas (sin random en render) para evitar hydration issues. */
const PARTICLES = [
  { x: -10, delay: 0, duration: 1.6, size: 4 },
  { x: 4, delay: 0.35, duration: 1.9, size: 3 },
  { x: 12, delay: 0.7, duration: 1.5, size: 5 },
  { x: -4, delay: 1.0, duration: 2.1, size: 3 },
  { x: 8, delay: 1.3, duration: 1.7, size: 4 }
];

/**
 * Racha diaria viva: llama animada con partículas flotantes
 * y mensaje de refuerzo positivo.
 */
const StreakFlame: React.FC<StreakFlameProps> = ({ days, showCount = true, message, className = '' }) => {
  const active = days > 0;

  return (
    <div className={`relative inline-flex items-center gap-2 ${className}`}>
      <div className="relative flex items-center justify-center w-9 h-9">
        {/* halo */}
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute inset-0 rounded-full blur-md ${active ? 'bg-orange-500/40' : 'bg-gray-600/30'}`}
        />
        {/* llama */}
        <motion.span
          animate={active ? { scale: [1, 1.12, 0.96, 1.08, 1], rotate: [0, -4, 3, -2, 0] } : { opacity: 0.4 }}
          transition={active ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' } : {}}
          className="relative text-xl leading-none"
          aria-hidden="true"
        >
          {active ? '🔥' : '🕯️'}
        </motion.span>
        {/* partículas */}
        {active && PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-orange-400"
            style={{ width: p.size, height: p.size, left: '50%', top: '30%' }}
            animate={{ y: [-4, -18], x: [0, p.x], opacity: [0, 0.9, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeOut' }}
          />
        ))}
      </div>
      {showCount && (
        <div className="flex flex-col leading-tight">
          <span className={`text-sm font-black ${active ? 'text-amber-400' : 'text-gray-500'}`}>{days}</span>
          <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">{days === 1 ? 'día' : 'días'}</span>
        </div>
      )}
      {message && (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[11px] font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-2.5 py-1"
        >
          {message}
        </motion.span>
      )}
    </div>
  );
};

export default StreakFlame;
