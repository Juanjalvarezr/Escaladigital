import React from 'react';
import { FORMAT_META, formatLabel, type ContentFormat } from '../../types/contentFormat';
import { useLanguageStore } from '../../stores/useLanguageStore';

interface FormatBadgeProps {
  format: ContentFormat;
  /** Texto opcional extra (ej. "4 min lectura", "Entregable", "Interactivo"). */
  detail?: string;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Insignia visual uniforme para diferenciar Curso / Taller / Simulador.
 */
const FormatBadge: React.FC<FormatBadgeProps> = ({
  format,
  detail,
  size = 'sm',
  className = ''
}) => {
  const { lang } = useLanguageStore();
  const meta = FORMAT_META[format];
  const label = formatLabel(format, lang);
  const pad = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-bold tracking-wide ${meta.bgClass} ${meta.textClass} ${meta.borderClass} ${pad} ${className}`}
      title={meta.tagline}
    >
      <span aria-hidden="true">{meta.icon}</span>
      <span>{label}</span>
      {detail && <span className="opacity-75 font-semibold">· {detail}</span>}
    </span>
  );
};

export default FormatBadge;
