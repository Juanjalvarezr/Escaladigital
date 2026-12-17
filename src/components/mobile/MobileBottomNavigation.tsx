import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { soundEffects } from '../../utils/soundEffects';
import { useLearningStore } from '../../stores/useLearningStore';

interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  match: (pathname: string) => boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'route',
    label: 'Ruta',
    icon: '⚡',
    path: '/mi-ruta',
    match: (p) => p === '/mi-ruta' || p === '/ruta'
  },
  {
    id: 'pillars',
    label: 'Pilares',
    icon: '🏗️',
    path: '/modules',
    match: (p) => p === '/modules' || p === '/dashboard' || p.startsWith('/area/')
  },
  {
    id: 'lab',
    label: 'Laboratorio',
    icon: '🛠️',
    path: '/laboratorio',
    match: (p) => p.startsWith('/laboratorio') || p === '/academia-procesos'
  },
  {
    id: 'progress',
    label: 'Progreso',
    icon: '📊',
    path: '/progress',
    match: (p) => p === '/progress' || p === '/pricing' || p === '/certificado' || p.startsWith('/certificado')
  },
  {
    id: 'profile',
    label: 'Perfil',
    icon: '👤',
    path: '/profile',
    match: (p) => p === '/profile' || p === '/team'
  }
];

export const MobileBottomNavigation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const streakDays = useLearningStore(state => state.streakDays);
  const freezeDays = useLearningStore(state => state.freezeDaysAvailable);

  return (
    <nav
      aria-label="Navegación principal móvil"
      className="fixed bottom-0 left-0 right-0 md:hidden bg-dark-secondary/95 backdrop-blur-xl border-t border-gray-800/90 z-50 safe-area-bottom shadow-[0_-8px_30px_rgba(0,0,0,0.45)]"
    >
      <div className="flex justify-around items-center h-16 px-1.5">
        {NAV_ITEMS.map((item) => {
          const isActive = item.match(location.pathname);

          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                soundEffects.playTap();
                navigate(item.path);
              }}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.label}
              className={`flex flex-1 min-w-0 flex-col items-center justify-center gap-1 px-1 py-1.5 relative rounded-2xl transition-colors ${
                isActive ? 'bg-white/5' : ''
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -top-0.5 w-9 h-1 bg-gradient-to-r from-electric-blue via-violet to-cyan-400 rounded-full shadow-[0_0_8px_rgba(139,92,246,0.7)]"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                />
              )}

              <motion.span
                animate={isActive ? { scale: 1.12, y: -1 } : { scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="text-lg relative leading-none"
                aria-hidden="true"
              >
                {item.icon}
                {item.id === 'route' && streakDays > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 flex items-center gap-px bg-gradient-to-r from-orange-500 to-red-500 text-white text-[8px] font-black px-1 py-px rounded-full shadow whitespace-nowrap">
                    🔥{streakDays}{freezeDays > 0 ? `🧊${freezeDays}` : ''}
                  </span>
                )}
              </motion.span>

              <span
                className={`text-[11px] font-bold tracking-wide transition-colors leading-none ${
                  isActive ? 'text-white' : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomNavigation;
