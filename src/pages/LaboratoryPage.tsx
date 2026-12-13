import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, FileText, Gauge, Play } from 'lucide-react';
import { BUSINESS_AREAS, MODULE_CATALOG, isModuleAvailable, type AreaId } from '../types';
import { LESSONS_PER_MODULE } from '../data/courseConfig';
import { FORMAT_META, type ContentFormat } from '../types/contentFormat';
import FormatFilterPills from '../components/ui/FormatFilterPills';
import FormatBadge from '../components/ui/FormatBadge';
import AreaIllustration from '../components/ui/AreaIllustration';
import { MicroWorkshopView, WORKSHOP_CONFIG } from '../components/interactive/MicroWorkshopView';
import { FinanceMarginSimulator } from '../components/interactive/FinanceMarginSimulator';
import { SalesObjectionSimulator } from '../components/interactive/SalesObjectionSimulator';
import { MarketingROISimulator } from '../components/interactive/MarketingROISimulator';
import { PrincipleSimulator } from '../components/interactive/PrincipleSimulator';
import { resolveSimulatorPreset } from '../data/simulatorPresets';
import { useLearningStore } from '../stores/useLearningStore';
import { useLanguageStore } from '../stores/useLanguageStore';
import { useAuth } from '../components/SupabaseAuthProvider';
import { completeLabItemUnified } from '../services/labProgress';
import { analytics } from '../services/analytics';
import { resolveCompanyId } from '../services/learningEvents';

/* ────────────────────────────────────────────────────────────────────────── */
/*  Catálogo de simuladores standalone                                         */
/* ────────────────────────────────────────────────────────────────────────── */
interface SimulatorDef {
  id: string;
  areaId: AreaId;
  title: string;
  description: string;
  time: string;
  difficulty: string;
  component: 'margin' | 'finance' | 'sales' | 'marketing';
}

const SIMULATORS: SimulatorDef[] = [
  {
    id: 'margin',
    areaId: 'finance',
    title: 'Simulador de Margen Universal',
    description: 'Desliza precio, costo y volumen para ver tu margen y rentabilidad proyectada en tiempo real.',
    time: '⏱️ 5 min',
    difficulty: 'Nivel 1: Cimientos',
    component: 'margin'
  },
  {
    id: 'finance-margin',
    areaId: 'finance',
    title: 'Simulador de Rentabilidad Financiera',
    description: 'Proyecta el impacto de tus decisiones de precio y costo en la utilidad del negocio.',
    time: '⏱️ 6 min',
    difficulty: 'Nivel 2: Aplicado',
    component: 'finance'
  },
  {
    id: 'sales-objection',
    areaId: 'sales',
    title: 'Simulador de Objeciones de Venta',
    description: 'Practica respuestas a las objeciones más comunes sin arriesgar una venta real.',
    time: '⏱️ 8 min',
    difficulty: 'Nivel 2: Aplicado',
    component: 'sales'
  },
  {
    id: 'marketing-roi',
    areaId: 'marketing',
    title: 'Simulador de ROI de Marketing',
    description: 'Calcula el retorno esperado de tus campañas antes de invertir un peso.',
    time: '⏱️ 6 min',
    difficulty: 'Nivel 2: Aplicado',
    component: 'marketing'
  }
];

const WORKSHOP_AREAS = ['finance', 'sales', 'marketing', 'operations', 'technology', 'talent', 'customer', 'management'];

const difficultyLabel = (d: 'beginner' | 'intermediate' | 'advanced', lang: 'es' | 'en' = 'es') =>
  d === 'beginner'
    ? (lang === 'en' ? 'Level 1: Foundations' : 'Nivel 1: Cimientos')
    : d === 'intermediate'
      ? (lang === 'en' ? 'Level 2: Applied' : 'Nivel 2: Aplicado')
      : (lang === 'en' ? 'Level 3: Advanced' : 'Nivel 3: Avanzado');

/* ────────────────────────────────────────────────────────────────────────── */
/*  Página principal del Laboratorio                                           */
/* ────────────────────────────────────────────────────────────────────────── */
const LaboratoryCatalog: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { lang, t } = useLanguageStore();
  const isGuest = !user || user.id.startsWith('guest_');
  const labCompletions = useLearningStore((s) => s.labCompletions);

  // Analytics: apertura del laboratorio
  useEffect(() => {
    if (user?.email && !user.id.startsWith('guest_')) {
      void analytics.trackEvent({
        companyId: resolveCompanyId(user),
        userId: user.id,
        eventName: 'laboratory_open',
        pagePath: typeof window !== 'undefined' ? window.location.pathname : undefined
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [searchParams, setSearchParams] = useSearchParams();
  const formatParam = searchParams.get('format');
  const [format, setFormatState] = useState<ContentFormat | 'todos'>(
    formatParam === 'curso' || formatParam === 'taller' || formatParam === 'simulador' ? formatParam : 'todos'
  );

  const setFormat = (f: ContentFormat | 'todos') => {
    setFormatState(f);
    if (user?.email && !user.id.startsWith('guest_') && f !== 'todos') {
      void analytics.trackEvent({
        companyId: resolveCompanyId(user),
        userId: user.id,
        eventName: 'format_selected',
        eventProperties: { format: f },
        pagePath: typeof window !== 'undefined' ? window.location.pathname : undefined
      });
    }
    const next = new URLSearchParams(searchParams);
    if (f === 'todos') next.delete('format'); else next.set('format', f);
    setSearchParams(next, { replace: true });
  };

  // Sincroniza el filtro si la URL cambia (p.ej. desde el Dashboard)
  useEffect(() => {
    const p = searchParams.get('format');
    setFormatState(p === 'curso' || p === 'taller' || p === 'simulador' ? p : 'todos');
  }, [searchParams]);

  const show = (f: ContentFormat) => format === 'todos' || format === f;

  const courseMinutes = LESSONS_PER_MODULE * 15;

  const counts = useMemo(() => ({
    cursos: BUSINESS_AREAS.reduce(
      (acc, a) => acc + (MODULE_CATALOG[a.id] || []).filter((m) => isModuleAvailable(m.id)).length,
      0
    ),
    talleres: WORKSHOP_AREAS.length,
    simuladores: SIMULATORS.length
  }), []);

  return (
    <div className="min-h-screen bg-dark-bg text-white pb-24">
      <header className="bg-dark-secondary/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="mb-3 flex items-center text-gray-400 hover:text-electric-blue transition-colors text-xs font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> {t('Volver', 'Back')}
          </button>
          <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-electric-blue">
            🧪 {t('Laboratorio', 'Laboratory')}
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            {t('Simuladores interactivos, talleres con entregable y cursos por formato.', 'Interactive simulators, workshops with deliverables and courses by format.')}
          </p>
          <div className="mt-4">
            <FormatFilterPills
              value={format}
              onChange={setFormat}
              counts={{
                todos: counts.cursos + counts.talleres + counts.simuladores,
                curso: counts.cursos,
                taller: counts.talleres,
                simulador: counts.simuladores
              }}
            />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-5 sm:py-6 space-y-8">
        {/* ── Simuladores ── */}
        {show('simulador') && (
          <section>
            <SectionTitle icon="🧮" title={t('Simuladores', 'Simulators')} subtitle={t('Proyecta números y toma decisiones sin arriesgar capital', 'Project numbers and make decisions without risking capital')} color={FORMAT_META.simulador.color} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SIMULATORS.map((sim, idx) => {
                const area = BUSINESS_AREAS.find((a) => a.id === sim.areaId);
                return (
                  <FormatCard
                    key={sim.id}
                    format="simulador"
                    index={idx}
                    title={sim.title}
                    description={sim.description}
                    area={area}
                    time={sim.time}
                    deliverable={t('Sin entregable · solo proyección', 'No deliverable · projection only')}
                    difficulty={sim.difficulty}
                    completed={Boolean(labCompletions[`simulador:${sim.areaId}`] || labCompletions[`sim:${sim.areaId}`])}
                    cta={labCompletions[`simulador:${sim.areaId}`] || labCompletions[`sim:${sim.areaId}`] ? t('Repasar simulador', 'Review simulator') : t('Abrir simulador', 'Open simulator')}
                    onClick={() => navigate(`/laboratorio/simulador/${sim.id}`)}
                  />
                );
              })}
            </div>
          </section>
        )}

        {/* ── Talleres ── */}
        {show('taller') && (
          <section>
            <SectionTitle icon="🛠️" title={t('Talleres Prácticos', 'Practical Workshops')} subtitle={t('Sal con un entregable concreto para tu empresa hoy', 'Leave with a concrete deliverable for your business today')} color={FORMAT_META.taller.color} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WORKSHOP_AREAS.map((areaId, idx) => {
                const area = BUSINESS_AREAS.find((a) => a.id === areaId);
                const cfg = WORKSHOP_CONFIG[areaId] || WORKSHOP_CONFIG['default'];
                return (
                  <FormatCard
                    key={areaId}
                    format="taller"
                    index={idx}
                    title={cfg.title.replace(/^Taller:\s*/i, '')}
                    description={cfg.exercise.prompt.split('?')[0] + '…'}
                    area={area}
                    time="⏱️ ~20 min"
                    deliverable={`📄 ${cfg.template.name}`}
                    difficulty={t('Nivel 1: Cimientos', 'Level 1: Foundations')}
                    completed={Boolean(labCompletions[`taller:${areaId}`])}
                    cta={labCompletions[`taller:${areaId}`] ? t('Repasar taller', 'Review workshop') : t('Empezar taller', 'Start workshop')}
                    onClick={() => navigate(`/laboratorio/taller/${areaId}`)}
                  />
                );
              })}
            </div>
          </section>
        )}

        {/* ── Cursos ── */}
        {show('curso') && (
          <section>
            <SectionTitle icon="🎓" title={t('Cursos & Masterclasses', 'Courses & Masterclasses')} subtitle={t('Lectura ágil con caso real y checkpoint mental', 'Agile reading with real case study and mental checkpoint')} color={FORMAT_META.curso.color} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BUSINESS_AREAS.flatMap((area) =>
                (MODULE_CATALOG[area.id] || [])
                  .filter((mod) => isModuleAvailable(mod.id))
                  .map((mod, midx) => (
                  <FormatCard
                    key={mod.id}
                    format="curso"
                    index={midx}
                    title={mod.name}
                    description={mod.description}
                    area={area}
                    time={`⏱️ ~${courseMinutes} min`}
                    deliverable={t('📄 Dominio del módulo + evaluación', '📄 Module mastery + assessment')}
                    difficulty={difficultyLabel(mod.difficulty, lang)}
                    cta={isGuest ? t('Probar lección gratis', 'Try free lesson') : t('Entrar al curso', 'Enter course')}
                    onClick={() =>
                      navigate(
                        isGuest
                          ? `/area/${area.id}/module/${mod.id}/lesson/lesson-1`
                          : `/area/${area.id}/module/${mod.id}`
                      )
                    }
                  />
                ))
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

/* ────────────────────────────────────────────────────────────────────────── */
/*  Sub-componentes                                                            */
/* ────────────────────────────────────────────────────────────────────────── */
const SectionTitle: React.FC<{ icon: string; title: string; subtitle: string; color: string }> = ({
  icon, title, subtitle, color
}) => (
  <div className="mb-4">
    <h2 className="text-lg font-black text-white flex items-center gap-2">
      <span>{icon}</span> {title}
      <span className="w-8 h-0.5 rounded-full" style={{ backgroundColor: color }} />
    </h2>
    <p className="text-xs text-gray-400">{subtitle}</p>
  </div>
);

const FormatCard: React.FC<{
  format: ContentFormat;
  index: number;
  title: string;
  description: string;
  area?: { id: string; name: string; color: string };
  time: string;
  deliverable: string;
  difficulty: string;
  completed?: boolean;
  cta: string;
  onClick: () => void;
}> = ({ format, index, title, description, area, time, deliverable, difficulty, completed, cta, onClick }) => {
  const meta = FORMAT_META[format];
  const { lang } = useLanguageStore();
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4) }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-dark-secondary/80 backdrop-blur-md border border-gray-800 rounded-2xl p-5 hover:border-gray-600 transition-all cursor-pointer flex flex-col gap-3"
    >
      <div className="flex items-start justify-between gap-2">
        <FormatBadge format={format} />
        {completed && (
          <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
            ✓ {lang === 'en' ? 'Completed' : 'Completado'}
          </span>
        )}
        {area && (
          <span
            className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-300"
            title={area.name}
          >
            <AreaIllustration areaId={area.id as AreaId} color={area.color} size={22} withBackground={false} />
            {area.name}
          </span>
        )}
      </div>
      <h3 className="font-extrabold text-white leading-snug">{title}</h3>
      <p className="text-xs text-gray-400 leading-relaxed line-clamp-3 flex-1">{description}</p>
      <div className="space-y-1 text-[11px] text-gray-400">
        <div className="flex items-center gap-1.5"><Clock className="w-3 h-3 text-amber-400" />{time}</div>
        <div className="flex items-center gap-1.5"><FileText className="w-3 h-3 text-cyan-300" />{deliverable}</div>
        <div className="flex items-center gap-1.5"><Gauge className="w-3 h-3 text-violet-300" />{difficulty}</div>
      </div>
      <button
        className={`mt-1 w-full rounded-xl py-2.5 text-xs font-black flex items-center justify-center gap-1.5 border transition-colors ${meta.bgClass} ${meta.textClass} ${meta.borderClass} hover:brightness-125`}
      >
        <Play className="w-3.5 h-3.5" /> {cta}
      </button>
    </motion.article>
  );
};

/* ────────────────────────────────────────────────────────────────────────── */
/*  Runner: taller / simulador standalone                                      */
/* ────────────────────────────────────────────────────────────────────────── */
const LaboratoryRunner: React.FC = () => {
  const { areaId, simId } = useParams<{ areaId?: string; simId?: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { lang, t } = useLanguageStore();
  const sector = useLearningStore((s) => s.sector);
  const back = () => navigate('/laboratorio');

  const handleSimDone = (sim: SimulatorDef) => {
    completeLabItemUnified(user, sim.areaId, 'simulador', sim.title, 'laboratory');
  };

  const backBar = (
    <div className="max-w-3xl mx-auto px-4 pt-6">
      <button
        onClick={back}
        className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-electric-blue transition-colors mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> {t('Volver al Laboratorio', 'Back to Laboratory')}
      </button>
    </div>
  );

  if (simId) {
    const sim = SIMULATORS.find((s) => s.id === simId);
    if (!sim) return <LaboratoryCatalog />;
    const preset = resolveSimulatorPreset(sector);
    return (
      <div className="min-h-screen bg-dark-bg text-white pb-16">
        <div className="max-w-3xl mx-auto px-4 pt-6">
          <button onClick={back} className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-electric-blue transition-colors mb-4">
            <ArrowLeft className="w-3.5 h-3.5" /> {t('Volver al Laboratorio', 'Back to Laboratory')}
          </button>
          <header className="mb-6">
            <FormatBadge format="simulador" detail={lang === 'en' ? 'Interactive lab' : 'Laboratorio interactivo'} />
            <h1 className="text-2xl font-black mt-2">{sim.title}</h1>
            <p className="text-sm text-gray-400 mt-1">{sim.description}</p>
          </header>
          {sim.component === 'margin' && <PrincipleSimulator preset={preset} onCompleted={() => { handleSimDone(sim); back(); }} />}
          {sim.component === 'finance' && <FinanceMarginSimulator onCompleted={() => { handleSimDone(sim); back(); }} />}
          {sim.component === 'sales' && <SalesObjectionSimulator onComplete={() => { handleSimDone(sim); back(); }} />}
          {sim.component === 'marketing' && <MarketingROISimulator onComplete={() => { handleSimDone(sim); back(); }} />}
        </div>
      </div>
    );
  }

  if (areaId) {
    const area = BUSINESS_AREAS.find((a) => a.id === areaId);
    const cfg = WORKSHOP_CONFIG[areaId] || WORKSHOP_CONFIG['default'];
    return (
      <div className="min-h-screen bg-dark-bg text-white">
        <div className="max-w-3xl mx-auto px-4 pt-6">
          {backBar}
          <header className="mb-6">
            <FormatBadge format="taller" detail={lang === 'en' ? 'Practical deliverable' : 'Entregable práctico'} />
            <h1 className="text-2xl font-black mt-2 flex items-center gap-2">
              {area && <AreaIllustration areaId={area.id as AreaId} color={area.color} size={34} withBackground={false} />}
              {cfg.title}
            </h1>
            <p className="text-sm text-gray-400 mt-1">{area ? `${area.name} · ` : ''}{t('Descarga la plantilla, ejecuta el ejercicio y marca tu checklist.', 'Download the template, run the exercise and check off your checklist.')}</p>
          </header>
          <MicroWorkshopView
            areaId={areaId}
            lessonId={`lab-${areaId}`}
            onComplete={back}
          />
        </div>
      </div>
    );
  }

  return <LaboratoryCatalog />;
};

export default LaboratoryRunner;
