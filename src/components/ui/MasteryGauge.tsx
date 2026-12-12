import React from 'react';
import { motion } from 'framer-motion';

interface MasteryGaugeProps {
  /** Porcentaje de dominio 0-100. */
  value: number;
  /** Color del área (hex). */
  color: string;
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
}

/**
 * Medidor circular de maestría con física de muelle:
 * el arco se llena con efecto spring al montar/actualizarse.
 */
const MasteryGauge: React.FC<MasteryGaugeProps> = ({
  value,
  color,
  size = 72,
  strokeWidth = 7,
  label,
  className = ''
}) => {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct / 100);
  const center = size / 2;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        {/* pista */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#252542"
          strokeWidth={strokeWidth}
        />
        {/* arco de progreso con resplandor */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ type: 'spring', stiffness: 60, damping: 15, mass: 0.8 }}
          style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          key={pct}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-sm font-black text-white leading-none"
        >
          {pct}%
        </motion.span>
        {label && <span className="text-[8px] uppercase tracking-wider text-gray-400 font-bold mt-0.5">{label}</span>}
      </div>
    </div>
  );
};

export default MasteryGauge;
