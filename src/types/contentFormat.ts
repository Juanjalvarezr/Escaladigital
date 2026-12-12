/**
 * Taxonomía de formatos de contenido (Fase A — Jerarquía Pedagógica).
 *
 * Cada elemento de la plataforma se clasifica en uno de tres formatos
 * con propósito, color e iconografía explícitos:
 *
 *  - curso:      lectura conceptual de 3-5 min, caso real y checkpoint.
 *  - taller:     entregable práctico descargable + checklist de acción.
 *  - simulador:  laboratorio interactivo para proyectar números/decisiones.
 */

export type ContentFormat = 'curso' | 'taller' | 'simulador';

export interface FormatMeta {
  id: ContentFormat;
  /** Emoji de la insignia. */
  icon: string;
  /** Etiqueta corta para pills y badges. */
  label: string;
  /** Etiqueta en inglés. */
  labelEn: string;
  /** Etiqueta plural para filtros ("Cursos"). */
  pluralLabel: string;
  pluralLabelEn: string;
  /** Descripción del propósito del formato. */
  tagline: string;
  taglineEn: string;
  /** Color principal (hex) para acentos y glows. */
  color: string;
  /** Clases Tailwind de texto/borde/fondo para badges. */
  textClass: string;
  bgClass: string;
  borderClass: string;
  dotClass: string;
}

export const FORMAT_META: Record<ContentFormat, FormatMeta> = {
  curso: {
    id: 'curso',
    icon: '🎓',
    label: 'Curso',
    labelEn: 'Course',
    pluralLabel: 'Cursos',
    pluralLabelEn: 'Courses',
    tagline: 'Modo Estrategia · Entiende el modelo mental',
    taglineEn: 'Strategy Mode · Understand the mental model',
    color: '#A78BFA',
    textClass: 'text-violet-300',
    bgClass: 'bg-violet-500/15',
    borderClass: 'border-violet-400/40',
    dotClass: 'bg-violet-400'
  },
  taller: {
    id: 'taller',
    icon: '🛠️',
    label: 'Taller',
    labelEn: 'Workshop',
    pluralLabel: 'Talleres',
    pluralLabelEn: 'Workshops',
    tagline: 'Modo Construcción · Sal con un entregable hoy',
    taglineEn: 'Build Mode · Leave with a deliverable today',
    color: '#FB923C',
    textClass: 'text-orange-300',
    bgClass: 'bg-orange-500/15',
    borderClass: 'border-orange-400/40',
    dotClass: 'bg-orange-400'
  },
  simulador: {
    id: 'simulador',
    icon: '🧮',
    label: 'Simulador',
    labelEn: 'Simulator',
    pluralLabel: 'Simuladores',
    pluralLabelEn: 'Simulators',
    tagline: 'Modo Laboratorio · Proyecta sin arriesgar capital',
    taglineEn: 'Lab Mode · Project without risking capital',
    color: '#22D3EE',
    textClass: 'text-cyan-300',
    bgClass: 'bg-cyan-500/15',
    borderClass: 'border-cyan-400/40',
    dotClass: 'bg-cyan-400'
  }
};

export const ALL_FORMATS: ContentFormat[] = ['curso', 'taller', 'simulador'];

export type AppLang = 'es' | 'en';

/** Etiqueta de formato según idioma. */
export const formatLabel = (format: ContentFormat, lang: AppLang = 'es'): string =>
  lang === 'en' ? FORMAT_META[format].labelEn : FORMAT_META[format].label;

/** Etiqueta plural de formato según idioma. */
export const formatPluralLabel = (format: ContentFormat, lang: AppLang = 'es'): string =>
  lang === 'en' ? FORMAT_META[format].pluralLabelEn : FORMAT_META[format].pluralLabel;

/** Tagline de formato según idioma. */
export const formatTagline = (format: ContentFormat, lang: AppLang = 'es'): string =>
  lang === 'en' ? FORMAT_META[format].taglineEn : FORMAT_META[format].tagline;

/** Etiqueta corta tipo "Curso · 4 min lectura". */
export const formatBadgeLabel = (format: ContentFormat, detail?: string): string => {
  const meta = FORMAT_META[format];
  return detail ? `${meta.icon} ${meta.label} · ${detail}` : `${meta.icon} ${meta.label}`;
};
