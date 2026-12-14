import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/SupabaseAuthProvider';
import { BUSINESS_AREAS } from '../types';
import { useAreaProgress } from '../hooks/useAreaProgress';
import AreaIllustration from '../components/ui/AreaIllustration';
import MasteryGauge from '../components/ui/MasteryGauge';
import { LAB_ITEMS_PER_AREA } from '../services/labProgress';
import { useLearningStore } from '../stores/useLearningStore';
import { motion } from 'framer-motion';
import { BookOpen, Clock, CheckCircle2, ArrowRight, Lock, FlaskConical } from 'lucide-react';
import { soundEffects } from '../utils/soundEffects';
import Breadcrumbs from '../components/ui/Breadcrumbs';

const AreaPage: React.FC = () => {
  const { areaId } = useParams<{ areaId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [area] = useState(BUSINESS_AREAS.find(a => a.id === areaId));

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

  const handleBack = () => {
    navigate('/dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg text-white pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-4">
          <div className="h-4 w-40 rounded bg-gray-800 animate-pulse" />
          <div className="h-24 rounded-2xl bg-gray-800/60 animate-pulse" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-36 rounded-2xl bg-gray-800/40 animate-pulse" style={{ animationDelay: `${i * 120}ms` }} />
          ))}
        </div>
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

  return (
    <div className="min-h-screen bg-dark-bg text-white pb-12">
      {/* Header Premium */}
      <header className="relative bg-dark-secondary border-b border-gray-800 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 relative z-10">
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
                <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                  {area.name}
                </h1>
              </div>
              <p className="text-sm sm:text-base text-gray-400 max-w-2xl line-clamp-2">{area.description}</p>
            </div>
            <MasteryGauge value={areaMastery} color={area.color} size={84} label="Dominio" className="hidden sm:inline-flex flex-shrink-0" />
          </div>
        </div>
      </header>

      {/* Main Content: ruta por fases (stepper) */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
        <Breadcrumbs items={[{ label: area.name }]} className="mb-4" />
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">
              Tu camino en {area.name}
            </h2>
            <p className="text-sm text-gray-400">
              Completa cada fase en orden: cada una te deja una acción lista para aplicar.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/laboratorio')}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#13182B] hover:bg-[#1B223C] border border-white/10 text-xs font-bold text-gray-200 transition-colors"
          >
            <FlaskConical className="w-3.5 h-3.5 text-emerald-400" />
            Talleres y simuladores
          </button>
        </div>

        {/* Stepper vertical de fases */}
        <ol className="relative space-y-0">
          {modules.map((module, idx) => {
            const completionPercentage = Math.round(
              ((module.completedLessons + module.completedQuizzes) /
               (module.totalLessons + module.totalQuizzes)) * 100
            );
            const isCompleted = completionPercentage >= 100;
            const hasStarted = completionPercentage > 0;
            const prevCompleted = idx === 0 || (() => {
              const prev = modules[idx - 1];
              const prevPct = Math.round(
                ((prev.completedLessons + prev.completedQuizzes) /
                 (prev.totalLessons + prev.totalQuizzes)) * 100
              );
              return prevPct >= 100;
            })();
            // Soft-lock: solo usuarios registrados; quien ya empezó el módulo nunca se bloquea
            const isLocked = !isGuest && !isCompleted && !hasStarted && !prevCompleted;
            const isCurrent = !isCompleted && !isLocked && (hasStarted || prevCompleted);
            const isLast = idx === modules.length - 1;

            return (
              <motion.li
                key={module.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className="relative flex gap-4"
              >
                {/* Columna del stepper: nodo + línea conectora */}
                <div className="flex flex-col items-center flex-shrink-0 w-9">
                  <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-black flex-shrink-0 ${
                    isCompleted
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                      : isLocked
                      ? 'bg-gray-800/60 border-gray-700 text-gray-500'
                      : isCurrent
                      ? 'bg-violet-600/25 border-violet-400 text-violet-200 shadow-[0_0_14px_rgba(139,92,246,0.35)]'
                      : 'bg-[#13182B] border-gray-700 text-gray-400'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : isLocked ? <Lock className="w-3.5 h-3.5" /> : idx + 1}
                  </div>
                  {!isLast && (
                    <div className={`w-0.5 flex-1 min-h-[24px] ${isCompleted ? 'bg-emerald-500/50' : 'bg-gray-800'}`} />
                  )}
                </div>

                {/* Tarjeta de la fase */}
                <div className={`flex-1 mb-3 rounded-2xl border p-4 transition-all ${
                  isLocked
                    ? 'bg-[#13182B]/50 border-gray-800/70'
                    : isCurrent
                    ? 'bg-[#13182B] border-violet-500/40 shadow-lg shadow-violet-900/20'
                    : 'bg-dark-secondary/70 border-gray-800'
                }`}>
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-violet-300">
                          Fase {idx + 1}
                        </span>
                        {isCompleted && (
                          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                            Completada
                          </span>
                        )}
                        {isCurrent && !isCompleted && (
                          <span className="text-[10px] font-bold text-violet-300 bg-violet-500/15 border border-violet-500/30 px-2 py-0.5 rounded-full">
                            Ahora
                          </span>
                        )}
                        {isLocked && (
                          <span className="text-[10px] font-bold text-gray-500 bg-gray-700/40 border border-gray-700 px-2 py-0.5 rounded-full">
                            Bloqueada
                          </span>
                        )}
                      </div>
                      <h3 className={`text-base sm:text-lg font-black mt-1 ${isLocked ? 'text-gray-400' : 'text-white'}`}>
                        {module.title}
                      </h3>
                    </div>
                    <span className={`text-xs font-black px-2.5 py-1 rounded-full border flex-shrink-0 ${
                      isCompleted
                        ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30'
                        : 'text-electric-blue bg-electric-blue/10 border-electric-blue/20'
                    }`}>
                      {completionPercentage}%
                    </span>
                  </div>

                  <p className={`text-xs sm:text-sm leading-relaxed mb-3 line-clamp-2 ${isLocked ? 'text-gray-500' : 'text-gray-400'}`}>
                    {module.description}
                  </p>

                  {/* Progreso */}
                  <div className="mb-3">
                    <div className="flex justify-between text-[11px] text-gray-500 font-medium mb-1">
                      <span className="flex items-center gap-1.5">
                        <BookOpen className="w-3 h-3" /> {module.totalLessons} lecciones
                        <Clock className="w-3 h-3 ml-1" /> ~20 min
                      </span>
                      <span className="text-gray-400">{module.completedLessons}/{module.totalLessons}</span>
                    </div>
                    <div className="w-full bg-dark-bg rounded-full h-1.5 border border-gray-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(module.completedLessons / module.totalLessons) * 100}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="bg-gradient-to-r from-electric-blue via-violet to-cyan-400 h-1.5 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Preview siempre disponible (soft-lock) */}
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.playTap();
                      setExpandedPreview((prev) => (prev === module.id ? null : module.id));
                    }}
                    className="text-[11px] font-bold text-violet-300 hover:text-white flex items-center gap-1 transition-colors mb-3"
                  >
                    <span>{expandedPreview === module.id ? '▾ Ocultar vista previa' : '▸ Ver qué incluye'}</span>
                  </button>
                  {expandedPreview === module.id && (
                    <div className="mb-3 rounded-xl border border-gray-800 bg-dark-bg/75 p-3 space-y-1.5 text-[11px] text-gray-300">
                      <div>⏱️ <strong>Tiempo por lección:</strong> ~4 min de foco</div>
                      <div>📄 <strong>Salida / Entregable:</strong> Plantilla aplicable + checklist de {area.name}</div>
                      <div>🎯 <strong>Dificultad:</strong> {idx === 0 ? 'Cimientos' : idx === 1 ? 'Sistematización' : 'Escalamiento'}</div>
                    </div>
                  )}

                  {/* CTA */}
                  {isLocked ? (
                    <div className="w-full py-2.5 px-4 rounded-xl text-xs font-bold flex justify-center items-center gap-2 bg-gray-800/50 text-gray-500 border border-gray-800">
                      <Lock className="w-3.5 h-3.5" />
                      Se desbloquea al completar la Fase {idx}
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        soundEffects.playTap();
                        handleModuleClick(module.id);
                      }}
                      className={`w-full py-2.5 px-4 rounded-xl transition-all text-xs sm:text-sm font-bold flex justify-center items-center gap-2 ${
                        isCurrent
                          ? 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-900/30'
                          : 'bg-dark-tertiary hover:bg-violet/25 text-white border border-gray-700 hover:border-violet-500'
                      }`}
                    >
                      <span>
                        {isCompleted
                          ? 'Repasar fase'
                          : hasStarted
                          ? 'Continuar fase'
                          : 'Empezar fase'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* Acceso directo al laboratorio del área */}
        <button
          type="button"
          onClick={() => navigate('/laboratorio')}
          className="mt-2 w-full rounded-2xl border border-emerald-500/25 bg-emerald-500/5 hover:bg-emerald-500/10 p-4 flex items-center justify-between transition-colors"
        >
          <div className="text-left">
            <div className="text-sm font-bold text-emerald-300">🧪 Práctica del área: talleres y simuladores</div>
            <div className="text-[11px] text-gray-500">{labDone}/{LAB_ITEMS_PER_AREA} completados — practica sin riesgo</div>
          </div>
          <ArrowRight className="w-4 h-4 text-emerald-400" />
        </button>
      </main>
    </div>
  );
};

export default AreaPage;
