import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, Sparkles, RefreshCw, Compass, Lock } from 'lucide-react';
import { useAuth } from '../components/SupabaseAuthProvider';
import { supabase } from '../supabase';
import { LESSONS_PER_MODULE, QUIZZES_PER_MODULE } from '../data/courseConfig';
import { buildAdaptivePath, pathCompletion, type PathStep } from '../services/adaptivePath';
import { isLabModuleId } from '../services/labProgress';
import { readUserDiagnostic } from '../utils/userScopedStorage';
import type { DiagnosticResult } from '../services/gemini';
import { useLearningStore } from '../stores/useLearningStore';
import { useLanguageStore } from '../stores/useLanguageStore';
import FormatBadge from '../components/ui/FormatBadge';
import AreaIllustration from '../components/ui/AreaIllustration';
import AIMasterclassModal from '../components/learning/AIMasterclassModal';
import { PageLoader } from '../components/ui/Skeletons';
import Breadcrumbs from '../components/ui/Breadcrumbs';

/** Carga el progreso real (módulos + laboratorio) para calcular la ruta. */
const usePathProgress = (userId: string | undefined, isGuest: boolean) => {
  const labCompletions = useLearningStore((s) => s.labCompletions);
  const [moduleProgress, setModuleProgress] = useState<Record<string, { done: number; total: number }>>({});
  const [labItems, setLabItems] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(!isGuest);

  useEffect(() => {
    if (isGuest || !userId) {
      // Invitados: solo laboratorio local
      const items: Record<string, string[]> = {};
      Object.keys(labCompletions).forEach((key) => {
        const [item, areaId] = key.split(':');
        if (!areaId) return;
        items[areaId] = [...(items[areaId] || []), item];
      });
      setLabItems(items);
      setModuleProgress({});
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const { data } = await supabase
          .from('user_progress')
          .select('module_id, completion_percentage, lessons_completed, quiz_score')
          .eq('user_id', userId)
          .limit(500);
        if (cancelled || !data) return;

        const mods: Record<string, { done: number; total: number }> = {};
        const labs: Record<string, string[]> = {};

        data.forEach((row: any) => {
          const moduleId = String(row.module_id || '');
          if (isLabModuleId(moduleId)) {
            const areaId = moduleId.replace('-lab', '');
            labs[areaId] = Array.isArray(row.lessons_completed)
              ? row.lessons_completed.filter((i: any) => typeof i === 'string')
              : [];
            return;
          }
          const done =
            (Array.isArray(row.lessons_completed) ? row.lessons_completed.length : 0) +
            ((Number(row.quiz_score) || 0) >= 70 ? 1 : 0);
          mods[moduleId] = { done, total: LESSONS_PER_MODULE + QUIZZES_PER_MODULE };
        });

        // Merge con store local (cubre items aún no sincronizados)
        Object.keys(labCompletions).forEach((key) => {
          const [item, areaId] = key.split(':');
          if (!areaId) return;
          const current = labs[areaId] || [];
          if (!current.includes(item)) labs[areaId] = [...current, item];
        });

        setModuleProgress(mods);
        setLabItems(labs);
      } catch {
        // sin progreso remoto: ruta desde cero + store local
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userId, isGuest, labCompletions]);

  return { moduleProgress, labItems, loading };
};

const PathPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isGuest = !user || user.id.startsWith('guest_');
  const { businessName, sector, mainChallenge } = useLearningStore();
  const { lang, t } = useLanguageStore();
  const [masterclass, setMasterclass] = useState<{ areaName: string; topic: string } | null>(null);

  const diagnostic = useMemo(
    () => readUserDiagnostic<DiagnosticResult>(user?.id) || readUserDiagnostic<DiagnosticResult>(null),
    [user?.id]
  );

  const { moduleProgress, labItems, loading } = usePathProgress(user?.id, isGuest);

  const steps = useMemo(
    () =>
      buildAdaptivePath({
        diagnostic,
        businessName,
        sector,
        mainChallenge,
        moduleProgress,
        labItems,
        isGuest,
        lang
      }),
    [diagnostic, businessName, sector, mainChallenge, moduleProgress, labItems, isGuest, lang]
  );

  const completion = pathCompletion(steps);
  const currentStep = steps.find((s) => s.status === 'current');

  if (loading) return <PageLoader label={t('Trazando tu ruta…', 'Charting your path…')} />;

  if (steps.length === 0) {
    return (
      <div className="min-h-screen bg-dark-bg text-white flex items-center justify-center p-6">
        <div className="text-center max-w-sm">
          <Compass className="w-12 h-12 text-electric-blue mx-auto mb-4" />
          <h1 className="text-xl font-bold">{t('Tu ruta se construye con tu diagnóstico', 'Your path is built from your diagnostic')}</h1>
          <p className="text-sm text-gray-400 mt-2">{t('Completa el diagnóstico IA para que generemos tus misiones personalizadas.', 'Complete the AI diagnostic so we can generate your personalized missions.')}</p>
          <button
            onClick={() => navigate('/?start=diagnostic')}
            className="mt-6 w-full rounded-2xl bg-gradient-to-r from-electric-blue to-violet px-5 py-3.5 font-bold"
          >
            {t('Generar mi ruta IA', 'Generate my AI path')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg text-white pb-24">
      {/* Header */}
      <header className="bg-dark-secondary/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <Breadcrumbs items={[{ label: 'Mi Ruta', path: '/mi-ruta' }, { label: 'Plan detallado' }]} className="mb-1" />
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-violet">
                ⚡ {t('Tu Ruta Adaptativa', 'Your Adaptive Path')}
              </h1>
              <p className="text-xs text-gray-400 mt-0.5">
                {businessName ? `${businessName} · ` : ''}{completion}% {t('de tu ruta completada', 'of your path completed')}
              </p>
            </div>
            <button
              onClick={() => navigate('/?start=diagnostic')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-dark-tertiary border border-gray-700 text-xs font-bold text-gray-300 hover:text-white hover:border-violet-500/50 transition-all"
              title={t('Regenerar diagnóstico y ruta', 'Regenerate diagnostic and path')}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t('Regenerar', 'Regenerate')}</span>
            </button>
          </div>
          {/* Barra de progreso de la ruta */}
          <div className="mt-3 w-full bg-dark-bg rounded-full h-2 border border-gray-800 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completion}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-electric-blue via-violet to-cyan-400 rounded-full"
            />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-5 sm:py-6">
        {/* Misión actual destacada */}
        {currentStep && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 rounded-2xl border border-electric-blue/40 bg-gradient-to-br from-electric-blue/10 to-violet/10 p-4 sm:p-5"
          >
            <p className="text-[11px] font-black uppercase tracking-wider text-electric-blue mb-1">▶ {t('Tu siguiente misión', 'Your next mission')}</p>
            <h2 className="text-lg font-black text-white">{currentStep.title}</h2>
            <p className="text-sm text-gray-300 mt-1">{currentStep.description}</p>
            <p className="text-xs text-gray-400 mt-2 italic">{currentStep.reason}</p>
            <button
              onClick={() =>
                currentStep.masterclass
                  ? setMasterclass({ areaName: currentStep.areaName, topic: currentStep.title })
                  : navigate(currentStep.path)
              }
              className="mt-4 w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-electric-blue to-violet text-white text-sm font-black flex items-center justify-center gap-2 shadow-lg shadow-electric-blue/20 hover:opacity-95 transition-opacity"
            >
              {currentStep.masterclass ? <Sparkles className="w-4 h-4" /> : <Play className="w-4 h-4" />}{' '}
              {currentStep.ctaLabel}
            </button>
          </motion.section>
        )}

        {/* Timeline de misiones */}
        <ol className="relative space-y-3 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-gray-800">
          {steps.map((step, idx) => (
            <PathStepCard
              key={step.id}
              step={step}
              index={idx}
              isLast={idx === steps.length - 1}
              onMasterclass={() => setMasterclass({ areaName: step.areaName, topic: step.title })}
            />
          ))}
        </ol>
      </main>

      <AIMasterclassModal
        isOpen={Boolean(masterclass)}
        onClose={() => setMasterclass(null)}
        areaName={masterclass?.areaName || ''}
        topic={masterclass?.topic || ''}
      />
    </div>
  );
};

const PathStepCard: React.FC<{
  step: PathStep;
  index: number;
  isLast: boolean;
  onMasterclass: () => void;
}> = ({ step, index, onMasterclass }) => {
  const navigate = useNavigate();
  const { t } = useLanguageStore();
  const meta = step.format === 'curso' ? 'bg-violet-500/15 text-violet-300 border-violet-400/40'
    : step.format === 'taller' ? 'bg-orange-500/15 text-orange-300 border-orange-400/40'
    : 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40';

  const node =
    step.status === 'done' ? (
      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
    ) : step.status === 'current' ? (
      <Play className="w-4 h-4 text-electric-blue fill-electric-blue" />
    ) : (
      <Lock className="w-4 h-4 text-gray-500" />
    );

  return (
    <motion.li
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.5) }}
      className={`relative flex gap-4 ${step.status === 'upcoming' ? 'opacity-60' : ''}`}
    >
      {/* Nodo del timeline */}
      <div className={`relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
        step.status === 'done'
          ? 'bg-emerald-500/15 border-emerald-500/40'
          : step.status === 'current'
            ? 'bg-electric-blue/15 border-electric-blue/50 shadow-[0_0_12px_rgba(0,128,255,0.35)]'
            : 'bg-dark-tertiary border-gray-700'
      }`}>
        {node}
      </div>

      {/* Card */}
      <div
        className={`flex-1 rounded-2xl border p-4 transition-colors ${
          step.status === 'current'
            ? 'border-electric-blue/40 bg-dark-secondary'
            : 'border-gray-800 bg-dark-secondary/60'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <FormatBadge format={step.format} />
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
              <AreaIllustration areaId={step.areaId} color={step.areaColor} size={18} withBackground={false} />
              {step.areaName}
            </span>
          </div>
          <span className="text-[10px] font-black text-gray-500">#{index + 1}</span>
        </div>

        <h3 className="mt-2 font-extrabold text-white leading-snug">{step.title}</h3>
        <p className="mt-1 text-xs text-gray-400 leading-relaxed line-clamp-2">{step.description}</p>
        <p className="mt-1.5 text-[11px] text-gray-500 italic leading-relaxed line-clamp-2">{step.reason}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() =>
              step.masterclass ? onMasterclass() : navigate(step.path)
            }
            className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black transition-all ${meta} hover:brightness-125`}
          >
            {step.masterclass ? <Sparkles className="w-3 h-3" /> : <Play className="w-3 h-3" />} {step.ctaLabel}
          </button>
          {step.format === 'curso' && !step.masterclass && step.status !== 'done' && (
            <button
              onClick={onMasterclass}
              className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-400/40 hover:bg-fuchsia-500/25 transition-all"
            >
              <Sparkles className="w-3 h-3" /> {t('Masterclass IA', 'AI Masterclass')}
            </button>
          )}
        </div>
      </div>
    </motion.li>
  );
};

export default PathPage;
