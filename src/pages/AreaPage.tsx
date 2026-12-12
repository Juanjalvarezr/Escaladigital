import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../components/SupabaseAuthProvider';
import { BUSINESS_AREAS } from '../types';
import { useAreaProgress } from '../hooks/useAreaProgress';
import AreaIllustration from '../components/ui/AreaIllustration';
import FormatFilterPills from '../components/ui/FormatFilterPills';
import FormatBadge from '../components/ui/FormatBadge';
import MasteryGauge from '../components/ui/MasteryGauge';
import { ALL_FORMATS, type ContentFormat } from '../types/contentFormat';
import { LAB_ITEMS_PER_AREA } from '../services/labProgress';
import { useLearningStore } from '../stores/useLearningStore';
import { motion } from 'framer-motion';
import { BookOpen, Clock, CheckCircle2, ArrowRight, Target } from 'lucide-react';
import { soundEffects } from '../utils/soundEffects';

const AreaPage: React.FC = () => {
  const { areaId } = useParams<{ areaId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [area] = useState(BUSINESS_AREAS.find(a => a.id === areaId));
  const [searchParams, setSearchParams] = useSearchParams();
  const formatParam = searchParams.get('format');
  const format: ContentFormat | 'todos' =
    formatParam === 'curso' || formatParam === 'taller' || formatParam === 'simulador'
      ? formatParam
      : 'todos';
  const setFormat = (next: ContentFormat | 'todos') => {
    if (next === 'todos') {
      searchParams.delete('format');
    } else {
      searchParams.set('format', next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const [expandedPreview, setExpandedPreview] = useState<string | null>(null);
  const labCompletions = useLearningStore((s) => s.labCompletions);
  const isGuest = !user || user.id.startsWith('guest_');

  const { data: areaData, isLoading: loading } = useAreaProgress(area?.id, user?.id, isGuest);
  const modules = areaData?.modules || [];
  const labDoneFromHook = areaData?.labDone || 0;

  const localLabDone = Object.keys(labCompletions || {}).filter(
    (k) => k.split(':')[1] === areaId
  ).length;
  const labDone = Math.max(labDoneFromHook, localLabDone);

  const areaSimulatorId: Record<string, string> = {
    finance: 'finance-margin',
    sales: 'sales-objection',
    marketing: 'marketing-roi'
  };

  useEffect(() => {
    if (!area) navigate('/dashboard');
  }, [area, navigate]);

  const handleModuleClick = (moduleId: string) => {
    if (!user || user.id.startsWith('guest_')) {
      navigate(`/area/${areaId}/module/${moduleId}/lesson/lesson-1`);
      return;
    }
    navigate(`/area/${areaId}/module/${moduleId}`);
  };

  const handleFormatClick = (moduleId: string, f: ContentFormat) => {
    if (f === 'curso') {
      handleModuleClick(moduleId);
    } else if (f === 'taller') {
      navigate(`/laboratorio/taller/${areaId}`);
    } else {
      navigate(`/laboratorio/simulador/${areaSimulatorId[String(areaId)] || 'margin'}`);
    }
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-electric-blue"></div>
      </div>
    );
  }

  if (!area) return null;

  // Dominio del área = items completados / items totales (módulos + laboratorio)
  const moduleDoneItems = modules.reduce((acc, m) => acc + m.completedLessons + m.completedQuizzes, 0);
  const moduleTotalItems = modules.reduce((acc, m) => acc + m.totalLessons + m.totalQuizzes, 0);
  const areaMastery = moduleTotalItems + LAB_ITEMS_PER_AREA > 0
    ? Math.round(((moduleDoneItems + labDone) / (moduleTotalItems + LAB_ITEMS_PER_AREA)) * 100)
    : 0;

  const formatCtaLabel: Record<ContentFormat, string> = {
    curso: 'Continuar curso',
    taller: 'Hacer taller',
    simulador: 'Abrir simulador'
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white pb-12">
      {/* Header Premium */}
      <header className="relative bg-dark-secondary border-b border-gray-800 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
          <button
            onClick={handleBack}
            className="mb-6 flex items-center text-gray-400 hover:text-electric-blue transition-colors group"
          >
            <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span>
            Volver a la Torre de Control
          </button>
          
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center mb-2">
                <span className="mr-4 flex-shrink-0"><AreaIllustration areaId={area.id} color={area.color} size={56} /></span>
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                  {area.name}
                </h1>
              </div>
              <p className="text-lg text-gray-400 max-w-2xl">{area.description}</p>
            </div>
            <MasteryGauge value={areaMastery} color={area.color} size={84} label="Dominio" className="hidden sm:inline-flex flex-shrink-0" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center">
            <span className="w-2 h-6 bg-electric-blue rounded-full mr-3"></span>
            Módulos del Área
          </h2>
          <p className="text-gray-400">
            Completa las fases estratégicas para escalar este pilar de tu negocio.
          </p>
          <div className="mt-4">
            <FormatFilterPills value={format} onChange={setFormat} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, idx) => {
            const completionPercentage = Math.round(
              ((module.completedLessons + module.completedQuizzes) / 
               (module.totalLessons + module.totalQuizzes)) * 100
            );
            const isCompleted = completionPercentage >= 100;

            return (
              <motion.article
                key={module.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.15 } }}
                whileTap={{ scale: 0.99 }}
                className="bg-dark-secondary/80 backdrop-blur-md border border-gray-800 rounded-3xl hover:border-violet/50 hover:shadow-2xl hover:shadow-violet-900/20 transition-all overflow-hidden flex flex-col justify-between group relative"
              >
                <div className="absolute top-0 right-0 w-36 h-36 bg-violet/5 rounded-full blur-2xl pointer-events-none group-hover:bg-violet/15 transition-all" />

                <div className="p-6 relative z-10">
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-violet/15 text-violet-300 border border-violet/30">
                        Módulo {idx + 1}
                      </span>
                      {isCompleted && (
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-2.5 h-2.5" /> Listo
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-black text-electric-blue bg-electric-blue/10 px-3 py-1 rounded-full uppercase tracking-wider border border-electric-blue/20">
                      {completionPercentage}%
                    </span>
                  </div>

                  {/* Formatos disponibles en este módulo */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {(format === 'todos' ? ALL_FORMATS : [format]).map((f) => (
                      <FormatBadge
                        key={f}
                        format={f}
                        detail={f === 'curso' ? '~15 min lectura' : f === 'taller' ? 'Entregable' : 'Interactivo'}
                      />
                    ))}
                  </div>

                  <h3 className="text-lg sm:text-xl font-black text-white group-hover:text-violet transition-colors mb-2">
                    {module.title}
                  </h3>

                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 min-h-[44px]">
                    {module.description}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-5">
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{module.totalLessons} lecciones</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>~20 min</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-violet" />
                      <span>1 evaluación</span>
                    </div>
                  </div>

                  {/* Preview Card Desplegable */}
                  <div className="mb-4">
                    <button
                      type="button"
                      onClick={() => {
                        soundEffects.playTap();
                        setExpandedPreview((prev) => (prev === module.id ? null : module.id));
                      }}
                      className="text-[11px] font-bold text-violet-300 hover:text-white flex items-center gap-1 transition-colors"
                    >
                      <span>{expandedPreview === module.id ? '▾ Ocultar vista previa' : '▸ Ver entregable y dificultad'}</span>
                    </button>
                    {expandedPreview === module.id && (
                      <div className="mt-2 rounded-xl border border-gray-800 bg-dark-bg/75 p-3 space-y-1.5 text-[11px] text-gray-300">
                        <div>⏱️ <strong>Tiempo por lección:</strong> ~4 min de foco</div>
                        <div>📄 <strong>Salida / Entregable:</strong> Plantilla aplicable + checklist de {area.name}</div>
                        <div>🎯 <strong>Dificultad:</strong> Nivel {idx + 1}: {idx === 0 ? 'Cimientos' : idx === 1 ? 'Sistematización' : 'Escalamiento'}</div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 mb-2">
                    <div className="flex justify-between text-xs text-gray-400 font-medium">
                      <span>Progreso acumulado</span>
                      <span className="text-white font-bold">{module.completedLessons}/{module.totalLessons}</span>
                    </div>
                    <div className="w-full bg-dark-bg rounded-full h-2 border border-gray-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(module.completedLessons / module.totalLessons) * 100}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="bg-gradient-to-r from-electric-blue via-violet to-cyan-400 h-2 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 relative z-10">
                  <button
                    onClick={() => {
                      soundEffects.playTap();
                      if (format === 'todos') handleModuleClick(module.id);
                      else handleFormatClick(module.id, format);
                    }}
                    className="w-full py-3 px-4 rounded-2xl transition-all text-xs sm:text-sm font-bold flex justify-center items-center gap-2 shadow-md bg-dark-tertiary hover:bg-violet/25 text-white border border-gray-700 hover:border-violet-500 group-hover:text-electric-blue"
                  >
                    <span>
                      {format === 'todos'
                        ? completionPercentage > 0 ? 'Continuar Módulo' : 'Iniciar Módulo'
                        : formatCtaLabel[format]}
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default AreaPage;
