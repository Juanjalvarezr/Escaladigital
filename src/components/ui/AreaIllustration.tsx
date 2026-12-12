import React from 'react';
import { motion } from 'framer-motion';

/**
 * Ilustraciones animadas por pilar de negocio.
 *
 * Lenguaje visual común: lienzo redondeado, halo con el color del área y una
 * escena geométrica animada con Framer Motion que da vida a cada pilar.
 */

export type AreaIllustrationId =
  | 'management'
  | 'sales'
  | 'marketing'
  | 'operations'
  | 'finance'
  | 'technology'
  | 'talent'
  | 'customer';

interface AreaIllustrationProps {
  areaId: AreaIllustrationId;
  /** Color principal del área (hex). */
  color: string;
  /** Tamaño en px del lado del SVG. */
  size?: number;
  /** Dibuja el lienzo de fondo con halo. */
  withBackground?: boolean;
  className?: string;
  title?: string;
}

const scenes: Record<AreaIllustrationId, (c: string) => React.ReactNode> = {
  // Gerencia: tablero de dirección con nodos que pulsan suavemente.
  management: (c) => (
    <>
      <motion.rect
        x="20" y="24" width="22" height="14" rx="3" fill={c} opacity="0.9"
        animate={{ opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path d="M31 38v9M31 47H26m5 0h20" stroke={c} strokeWidth="2.4" strokeLinecap="round" />
      <motion.rect
        x="14" y="54" width="18" height="12" rx="3" fill="#fff"
        animate={{ opacity: [0.55, 0.9, 0.55] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 0 }}
      />
      <motion.rect
        x="41" y="54" width="18" height="12" rx="3" fill="#fff"
        animate={{ opacity: [0.55, 0.9, 0.55] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 0.4 }}
      />
      <motion.rect
        x="68" y="54" width="18" height="12" rx="3" fill="#fff"
        animate={{ opacity: [0.45, 0.85, 0.45] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 0.8 }}
      />
    </>
  ),
  // Ventas: embudo de conversión con partículas de prospectos que descienden.
  sales: (c) => (
    <>
      <path d="M16 22h64l-18 22v14l-12 8V46L16 22z" fill={c} opacity="0.9" />
      <path d="M28 30h40" stroke="#0B1020" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      <motion.circle
        cx="40" cy="18" r="3" fill="#fff"
        animate={{ cy: [16, 48, 74], opacity: [0, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        cx="56" cy="18" r="2.5" fill="#fff"
        animate={{ cy: [16, 48, 74], opacity: [0, 0.9, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 1.1, ease: 'easeInOut' }}
      />
      <motion.circle
        cx="48" cy="74" r="6" fill="#fff"
        animate={{ scale: [0.92, 1.12, 0.92], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  ),
  // Marketing: megáfono con ondas expansivas concéntricas.
  marketing: (c) => (
    <>
      <path d="M18 42h16l20-11v40L34 60h-16z" fill={c} opacity="0.9" />
      <rect x="14" y="38" width="6" height="26" rx="3" fill="#fff" opacity="0.75" />
      <motion.path
        d="M62 34a14 14 0 0 1 0 28"
        stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none"
        animate={{ opacity: [0.25, 0.95, 0.25], x: [0, 2, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M70 28a22 22 0 0 1 0 40"
        stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none"
        animate={{ opacity: [0.15, 0.8, 0.15], x: [0, 3, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: 0.45, ease: 'easeInOut' }}
      />
    </>
  ),
  // Operaciones: dos engranajes girando sincronizados.
  operations: (c) => (
    <>
      <motion.g
        style={{ transformOrigin: '38px 38px' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="38" cy="38" r="13" fill="none" stroke={c} strokeWidth="5" strokeDasharray="7 5" strokeLinecap="round" />
        <circle cx="38" cy="38" r="4" fill={c} opacity="0.85" />
      </motion.g>
      <motion.g
        style={{ transformOrigin: '62px 60px' }}
        animate={{ rotate: -360 }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="62" cy="60" r="9" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="5 4" strokeLinecap="round" opacity="0.85" />
        <circle cx="62" cy="60" r="2.5" fill="#fff" opacity="0.8" />
      </motion.g>
      <path d="M38 24v-6M38 58v-6M24 38h-6M58 38h-6" stroke={c} strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
    </>
  ),
  // Finanzas: barras de crecimiento elevándose + punto de tendencia pulsante.
  finance: (c) => (
    <>
      <motion.rect
        x="20" y="52" width="10" height="20" rx="2.5" fill="#fff" opacity="0.5"
        initial={{ scaleY: 0.4 }}
        animate={{ scaleY: [0.85, 1, 0.85] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '25px 72px' }}
      />
      <motion.rect
        x="36" y="42" width="10" height="30" rx="2.5" fill="#fff" opacity="0.7"
        animate={{ scaleY: [0.85, 1, 0.85] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.3, ease: 'easeInOut' }}
        style={{ transformOrigin: '41px 72px' }}
      />
      <motion.rect
        x="52" y="32" width="10" height="40" rx="2.5" fill={c} opacity="0.95"
        animate={{ scaleY: [0.88, 1.04, 0.88] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.6, ease: 'easeInOut' }}
        style={{ transformOrigin: '57px 72px' }}
      />
      <path d="M20 44l18-10 16-8 18-12" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <motion.circle
        cx="72" cy="22" r="3.8" fill="#fff"
        animate={{ r: [3.2, 5.2, 3.2], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  ),
  // Tecnología: pantalla con código y nodos de conexión pulsantes.
  technology: (c) => (
    <>
      <rect x="18" y="22" width="60" height="40" rx="5" fill="none" stroke={c} strokeWidth="4" />
      <motion.path
        d="M32 36l-9 8 9 8M48 36l9 8-9 8"
        stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path d="M42 62v8h12v-8" fill={c} opacity="0.8" />
      <motion.circle
        cx="70" cy="74" r="4" fill="#fff"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <motion.circle
        cx="24" cy="74" r="4" fill={c}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: 0.9 }}
      />
    </>
  ),
  // Talento: personas sincronizadas con pulso suave.
  talent: (c) => (
    <>
      <motion.g
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="36" cy="36" r="9" fill={c} opacity="0.95" />
        <path d="M22 66a14 14 0 0 1 28 0z" fill={c} opacity="0.75" />
      </motion.g>
      <motion.g
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, delay: 0.5, ease: 'easeInOut' }}
      >
        <circle cx="62" cy="36" r="9" fill="#fff" opacity="0.75" />
        <path d="M48 66a14 14 0 0 1 28 0z" fill="#fff" opacity="0.5" />
      </motion.g>
    </>
  ),
  // Cliente: objetivo centrado con anillos pulsantes.
  customer: (c) => (
    <>
      <motion.circle
        cx="48" cy="48" r="24" fill="none" stroke={c} strokeWidth="4"
        animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '48px 48px' }}
      />
      <circle cx="48" cy="48" r="14" fill="none" stroke="#fff" strokeWidth="3" opacity="0.65" />
      <motion.circle
        cx="48" cy="48" r="6" fill={c}
        animate={{ r: [5.5, 7.5, 5.5] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path d="M48 24v-6M48 78v-6M24 48h-6M78 48h-6" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    </>
  )
};

const AreaIllustration: React.FC<AreaIllustrationProps> = ({
  areaId,
  color,
  size = 96,
  withBackground = true,
  className = '',
  title
}) => {
  const gradientId = `area-ill-${areaId}`;
  const hexColor = color && color.startsWith('#') ? color : '#8B5CF6';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      role="img"
      aria-label={title ? String(title) : `Ilustración del pilar ${areaId}`}
      className={className}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {withBackground ? (
        <>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={hexColor} stopOpacity="0.55" />
              <stop offset="100%" stopColor={hexColor} stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="88" height="88" rx="24" fill={`url(#${gradientId})`} />
          <rect x="4" y="4" width="88" height="88" rx="24" fill="none" stroke={hexColor} strokeOpacity="0.35" strokeWidth="1.5" />
        </>
      ) : null}
      {scenes[areaId]?.(hexColor)}
    </svg>
  );
};

export default AreaIllustration;
