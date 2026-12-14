import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { BUSINESS_AREAS, MODULE_CATALOG } from '../../types';
import { soundEffects } from '../../utils/soundEffects';
import { useLearningStore } from '../../stores/useLearningStore';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  path: string;
  category: 'Navegación' | 'Pilares' | 'Cursos' | 'Simuladores' | 'Talleres';
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const learningTimeline = useLearningStore((s) => s.learningTimeline);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [isOpen]);

  const items: CommandItem[] = useMemo(() => {
    // "Continuar donde quedaste": último pilar con actividad real
    const lastAreaId = learningTimeline?.find((e) => e.areaId)?.areaId;
    const lastArea = BUSINESS_AREAS.find((a) => a.id === lastAreaId);
    const continueItems: CommandItem[] = lastArea
      ? [{
          id: 'continue-here',
          title: `▶️ Continuar en ${lastArea.name}`,
          subtitle: 'Tu último pilar con actividad',
          icon: '▶️',
          path: `/area/${lastArea.id}`,
          category: 'Navegación'
        }]
      : [];

    const navItems: CommandItem[] = [
      { id: 'nav-hoy', title: 'Hoy (Inicio)', subtitle: 'Tu siguiente paso y pilares', icon: '🎯', path: '/dashboard', category: 'Navegación' },
      { id: 'nav-ruta', title: 'Mi Ruta IA', subtitle: 'Plan personalizado paso a paso', icon: '⚡', path: '/mi-ruta', category: 'Navegación' },
      { id: 'nav-lab', title: 'Laboratorio', subtitle: 'Talleres y simuladores interactivos', icon: '🛠️', path: '/laboratorio', category: 'Navegación' },
      { id: 'nav-progress', title: 'Progreso & Radar 360°', subtitle: 'Radar empresarial, timeline e informe PDF', icon: '📊', path: '/progress', category: 'Navegación' },
      { id: 'nav-pricing', title: 'Plan Pro & Promo Lanzamiento', subtitle: 'Código ESCALA2026 sin tarjeta', icon: '💎', path: '/pricing', category: 'Navegación' },
      { id: 'nav-team', title: 'Equipo', subtitle: 'Gestiona miembros de tu empresa', icon: '👥', path: '/team', category: 'Navegación' },
      { id: 'nav-profile', title: 'Mi Perfil & Ajustes', subtitle: 'Datos de empresa y audio', icon: '👤', path: '/profile', category: 'Navegación' }
    ];

    const areaItems: CommandItem[] = BUSINESS_AREAS.map((a) => ({
      id: `area-${a.id}`,
      title: a.name,
      subtitle: a.description,
      icon: a.icon,
      path: `/area/${a.id}`,
      category: 'Pilares'
    }));

    const simItems: CommandItem[] = [
      { id: 'sim-margin', title: 'Simulador de Margen y Precios', subtitle: 'Finanzas · Calcula punto de equilibrio y utilidad', icon: '🧮', path: '/laboratorio/simulador/finance-margin', category: 'Simuladores' },
      { id: 'sim-sales', title: 'Simulador de Objeciones de Ventas', subtitle: 'Ventas · Entrena respuestas de cierre', icon: '🎯', path: '/laboratorio/simulador/sales-objection', category: 'Simuladores' },
      { id: 'sim-mkt', title: 'Simulador de ROI en Marketing', subtitle: 'Marketing · Proyecta retorno de inversión', icon: '📈', path: '/laboratorio/simulador/marketing-roi', category: 'Simuladores' }
    ];

    const moduleItems: CommandItem[] = BUSINESS_AREAS.flatMap((a) =>
      (MODULE_CATALOG[a.id as keyof typeof MODULE_CATALOG] || []).map((m) => ({
        id: `mod-${m.id}`,
        title: `${m.name} (${a.name})`,
        subtitle: `${m.description} · ${m.difficulty === 'beginner' ? 'Básico' : m.difficulty === 'intermediate' ? 'Intermedio' : 'Avanzado'}`,
        icon: a.icon,
        path: `/area/${a.id}/module/${m.id}`,
        category: 'Cursos' as const
      }))
    );

    const workshopItems: CommandItem[] = BUSINESS_AREAS.slice(0, 4).map((a) => ({
      id: `ws-${a.id}`,
      title: `Taller Práctico de ${a.name}`,
      subtitle: 'Plantilla Excel (.CSV) + Checklist ejecutable',
      icon: '📋',
      path: `/laboratorio/taller/${a.id}`,
      category: 'Talleres'
    }));

    return [...continueItems, ...navItems, ...moduleItems, ...areaItems, ...simItems, ...workshopItems];
  }, [learningTimeline]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  // Reset del índice activo al filtrar
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    setActiveIndex((i) => Math.min(i, Math.max(filtered.length - 1, 0)));
  }, [filtered.length]);

  const handleSelect = (path: string) => {
    soundEffects.playTap();
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl rounded-2xl border border-white/10 bg-[#13182B] shadow-2xl overflow-hidden text-white"
            role="dialog"
            aria-label="Buscador rápido de Escala Digital"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5 bg-[#0B0F19]/60">
              <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') onClose();
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
                  }
                  if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setActiveIndex((i) => Math.max(i - 1, 0));
                  }
                  if (e.key === 'Enter' && filtered[activeIndex]) handleSelect(filtered[activeIndex].path);
                }}
                placeholder="Buscar pilar, simulador, taller o sección..."
                className="w-full bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
                aria-label="Cerrar buscador"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-gray-400">
                  No se encontraron resultados para "{query}"
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelect(item.path)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors group ${
                      idx === activeIndex ? 'bg-[#1B223C]' : 'hover:bg-[#1B223C]/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-lg flex-shrink-0" aria-hidden="true">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-gray-400 truncate">
                          {item.category} · {item.subtitle}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-electric-blue flex-shrink-0" />
                  </button>
                ))
              )}
            </div>

            {/* Footer hint */}
            <div className="border-t border-white/10 px-4 py-2 bg-[#0B0F19]/40 flex items-center justify-between text-[10px] text-gray-500">
              <span>↑↓ navegar · Enter abrir · Esc cerrar</span>
              <span className="hidden sm:inline">Atajo: Ctrl + K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
