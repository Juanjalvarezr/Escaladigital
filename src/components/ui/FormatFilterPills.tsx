import React from 'react';
import { motion } from 'framer-motion';
import { FORMAT_META, ALL_FORMATS, formatPluralLabel, type ContentFormat } from '../../types/contentFormat';
import { useLanguageStore } from '../../stores/useLanguageStore';

interface FormatFilterPillsProps {
  value: ContentFormat | 'todos';
  onChange: (format: ContentFormat | 'todos') => void;
  /** Si se pasa, las pills navegan con ?format=… en lugar de filtrar local. */
  counts?: Partial<Record<ContentFormat | 'todos', number>>;
  className?: string;
}

const FormatFilterPills: React.FC<FormatFilterPillsProps> = ({ value, onChange, counts, className = '' }) => {
  const { lang, t } = useLanguageStore();

  const options: { id: ContentFormat | 'todos'; label: string; icon: string }[] = [
    { id: 'todos', label: t('Todos', 'All'), icon: '✨' },
    ...ALL_FORMATS.map((f) => ({
      id: f as ContentFormat | 'todos',
      label: formatPluralLabel(f, lang),
      icon: FORMAT_META[f].icon
    }))
  ];

  return (
    <div
      role="tablist"
      aria-label={t('Filtrar por formato de contenido', 'Filter by content format')}
      className={`flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none ${className}`}
    >
      {options.map((option) => {
        const active = value === option.id;
        const meta = option.id === 'todos' ? null : FORMAT_META[option.id];
        const count = counts?.[option.id];

        return (
          <button
            key={option.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.id)}
            className={`relative shrink-0 flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold border transition-colors ${
              active
                ? meta
                  ? `${meta.bgClass} ${meta.textClass} ${meta.borderClass}`
                  : 'bg-white/10 text-white border-white/30'
                : 'bg-dark-secondary/60 text-gray-400 border-gray-800 hover:text-gray-200 hover:border-gray-600'
            }`}
          >
            <span aria-hidden="true">{option.icon}</span>
            <span>{option.label}</span>
            {typeof count === 'number' && (
              <span className={`ml-0.5 rounded-full px-1.5 py-px text-[10px] font-black ${
                active ? 'bg-black/20' : 'bg-gray-800 text-gray-400'
              }`}>
                {count}
              </span>
            )}
            {active && (
              <motion.span
                layoutId="format-pill-glow"
                className={`absolute inset-0 rounded-full ${meta ? meta.dotClass : 'bg-white'} opacity-10 blur-md -z-10`}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default FormatFilterPills;
