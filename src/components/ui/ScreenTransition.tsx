import React from 'react';
import { motion } from 'framer-motion';

/**
 * Transición de pantalla entre rutas.
 *
 * Mismas tokens visuales en toda la app: entrada suave hacia arriba y salida
 * hacia abajo, con retardo corto para que la navegación se sienta continua.
 */

export const screenTransition = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 }
};

export const screenTransitionProps = {
  transition: { duration: 0.22, ease: [0.22, 0.61, 0.36, 1] as [number, number, number, number] }
};

const ScreenTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={screenTransition.initial}
    animate={screenTransition.animate}
    exit={screenTransition.exit}
    transition={screenTransitionProps.transition}
    className="min-h-screen"
  >
    {children}
  </motion.div>
);

export default ScreenTransition;
