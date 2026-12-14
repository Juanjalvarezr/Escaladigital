import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface Crumb {
  label: string;
  /** Si se omite, el crumb es texto plano (nivel actual). */
  path?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
  className?: string;
}

/** Migas de pan compactas: Inicio › Área › Fase › Lección. */
const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  const navigate = useNavigate();

  return (
    <nav aria-label="Breadcrumb" className={`flex items-center gap-1 text-[11px] sm:text-xs text-gray-500 ${className}`}>
      <button
        type="button"
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-1 hover:text-electric-blue transition-colors"
        aria-label="Ir al inicio"
      >
        <Home className="w-3 h-3" />
        <span className="hidden sm:inline">Inicio</span>
      </button>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            <ChevronRight className="w-3 h-3 text-gray-600 flex-shrink-0" />
            {item.path && !isLast ? (
              <button
                type="button"
                onClick={() => navigate(item.path!)}
                className="truncate max-w-[140px] sm:max-w-none hover:text-electric-blue transition-colors"
              >
                {item.label}
              </button>
            ) : (
              <span className={`truncate max-w-[160px] sm:max-w-none ${isLast ? 'text-gray-300 font-semibold' : 'text-gray-500'}`}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
