import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../components/SupabaseAuthProvider';
import { BUSINESS_AREAS } from '../types';
import AreaCard from '../components/AreaCard';
import { useLearningStore } from '../stores/useLearningStore';
import { DailyRetentionWidget } from '../components/interactive/DailyRetentionWidget';
import { DailyChallengeModal } from '../components/interactive/DailyChallengeModal';
import { StreakLevelWidget } from '../components/interactive/StreakLevelWidget';
import FormatFilterPills from '../components/ui/FormatFilterPills';
import type { ContentFormat } from '../types/contentFormat';
import { DashboardSkeleton } from '../components/ui/Skeletons';
import { useDashboardData } from '../hooks/useDashboardData';
import { fetchAreaProgress } from '../hooks/useAreaProgress';
import { createEmptyProgress, type ProgressData } from '../services/progressService';
import { ArrowRight, BarChart3 } from 'lucide-react';
import { useLanguageStore } from '../stores/useLanguageStore';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguageStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const {
    recordActivity,
    learningTimeline,
    businessName,
    dailyChallengeCompleted,
    weeklyTopicViews,
    labCompletions
  } = useLearningStore();

  const isRegisteredUser = Boolean(user?.email && !user.id.startsWith('guest_'));
  const isGuest = !isRegisteredUser;

  const { data: dashboardData, isLoading: loading } = useDashboardData(
    user?.id,
    isRegisteredUser,
    labCompletions
  );

  const progress: ProgressData = dashboardData?.progress || createEmptyProgress();
  const diagnostic = dashboardData?.diagnostic || null;

  const [showDailyChallenge, setShowDailyChallenge] = useState(false);

  useEffect(() => {
    recordActivity();
    if (dailyChallengeCompleted) return;
    const timer = window.setTimeout(() => {
      setShowDailyChallenge(true);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [dailyChallengeCompleted, recordActivity]);

  const handleAreaClick = (areaId: string) => {
    navigate(`/area/${areaId}`);
  };

  const prefetchArea = (areaId: string) => {
    void queryClient.prefetchQuery({
      queryKey: ['area-progress', areaId, user?.id || 'guest', isGuest],
      queryFn: () => fetchAreaProgress(areaId, user?.id, isGuest),
      staleTime: 1000 * 60 * 3
    });
  };

  if (loading) return <DashboardSkeleton />;

  const completedLessonsTotal = Object.values(progress).reduce(
    (acc, a) => acc + a.completedLessons,
    0
  );

  const getAreaStatus = (areaId: string): 'Completado' | 'En progreso' | 'Visto' | 'No visto' => {
    const areaProgress = progress[areaId];
    if (
      areaProgress &&
      areaProgress.totalLessons > 0 &&
      areaProgress.completedLessons >= areaProgress.totalLessons
    ) {
      return 'Completado';
    }
    if (areaProgress && (areaProgress.completedLessons > 0 || areaProgress.completedQuizzes > 0)) {
      return 'En progreso';
    }
    if (Object.keys(weeklyTopicViews || {}).some((key) => key.startsWith(`${areaId}:`))) {
      return 'Visto';
    }
    return 'No visto';
  };

  const lastAreaId =
    learningTimeline?.find((event) => event.areaId)?.areaId ||
    diagnostic?.recommendedModules?.[0] ||
    BUSINESS_AREAS.find((area) => getAreaStatus(area.id) === 'En progreso')?.id;
  const continueArea = BUSINESS_AREAS.find((area) => area.id === lastAreaId) || BUSINESS_AREAS[0];

  const firstName =
    user?.user_metadata?.name ||
    user?.user_metadata?.display_name ||
    user?.email?.split('@')[0] ||
    t('Líder', 'Leader');

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <DailyChallengeModal
        isOpen={showDailyChallenge}
        onClose={() => setShowDailyChallenge(false)}
      />

      {/* Focused 3-block container with generous whitespace */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* BLOQUE 1: Saludo + Racha & Nivel + Modo de Trabajo */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {t('Hola', 'Hi')}, {firstName}
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                {businessName ? (
                  <>
                    {t('Construyendo', 'Building')} <strong className="text-white">{businessName}</strong> · {t('Un paso medible a la vez.', 'One measurable step at a time.')}
                  </>
                ) : (
                  t('Elige un enfoque breve para avanzar hoy en tu negocio.', 'Pick a quick focus to move your business forward today.')
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/progress')}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#13182B] hover:bg-[#1B223C] border border-white/10 text-xs font-bold text-gray-200 transition-colors"
            >
              <BarChart3 className="w-4 h-4 text-electric-blue" />
              <span>{t('Ver mi Radar 360°', 'View my 360° Radar')}</span>
            </button>
          </div>

          <StreakLevelWidget onOpenDailyChallenge={() => setShowDailyChallenge(true)} />

          <div className="rounded-2xl border border-white/10 bg-[#13182B]/80 px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
              {t('Explorar por formato', 'Explore by format')}
            </p>
            <FormatFilterPills
              value="todos"
              onChange={(f: ContentFormat | 'todos') => {
                if (f !== 'todos') navigate(`/laboratorio?format=${f}`);
              }}
            />
          </div>
        </section>

        {/* BLOQUE 2: Tarjeta Protagonista Única ("Tu siguiente paso de hoy") */}
        <section aria-labelledby="next-step-title" className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 rounded-3xl border border-violet-500/30 bg-gradient-to-br from-[#13182B] via-[#1B223C] to-[#13182B] p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-xl">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-300 bg-violet-500/15 border border-violet-500/30 px-2.5 py-0.5 rounded-full">
                🎯 {t('Tu siguiente paso de hoy', 'Your next step today')} · 4 min
              </span>
              <h2 id="next-step-title" className="mt-3 text-xl sm:text-2xl font-black text-white">
                {!diagnostic
                  ? t('Descubre tu punto de partida', 'Discover your starting point')
                  : completedLessonsTotal === 0
                  ? `${t('Comienza con', 'Start with')} ${continueArea.name}`
                  : `${t('Continúa en', 'Continue with')} ${continueArea.name}`}
              </h2>
              <p className="mt-2 text-sm text-gray-300 leading-relaxed max-w-xl">
                {!diagnostic
                  ? t('Completa el diagnóstico de 2 minutos para recibir una ruta personalizada para tu negocio.', 'Complete the 2-minute diagnostic to get a personalized roadmap for your business.')
                  : completedLessonsTotal === 0
                  ? t('Tu ruta ya está lista. Completa tu primera lección breve y llévate una acción aplicable hoy.', 'Your roadmap is ready. Complete your first short lesson and take home an actionable step today.')
                  : `${t('Llevas', 'You have')} ${completedLessonsTotal} ${
                      completedLessonsTotal === 1
                        ? t('lección completada', 'lesson completed')
                        : t('lecciones completadas', 'lessons completed')
                    }. ${t('Sigue construyendo tu sistema.', 'Keep building your system.')}`}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() =>
                  navigate(!diagnostic ? '/?start=diagnostic' : `/area/${continueArea.id}`)
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 px-5 py-3 text-sm font-bold text-white shadow-lg transition-all"
              >
                <span>{!diagnostic ? t('Hacer diagnóstico', 'Take diagnostic') : t('Continuar ahora', 'Continue now')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {diagnostic && (
                <button
                  type="button"
                  onClick={() => navigate('/mi-ruta')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0B0F19]/60 hover:bg-[#1B223C] px-4 py-3 text-xs sm:text-sm font-bold text-gray-200 transition-colors"
                >
                  <span>⚡ {t('Ver mi ruta completa', 'View my full roadmap')}</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-4">
            <DailyRetentionWidget onOpenModal={() => setShowDailyChallenge(true)} />
          </div>
        </section>

        {/* BLOQUE 3: Grid Limpio de los 8 Pilares de Escalamiento */}
        <section aria-labelledby="pillars-heading" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h2 id="pillars-heading" className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-electric-blue" />
              <span>{t('Los 8 Pilares de tu Empresa', 'The 8 Pillars of Your Business')}</span>
            </h2>
            <span className="text-xs text-gray-400">
              {t('Selecciona un pilar para ver sus cursos, talleres y simuladores', 'Select a pillar to see its courses, workshops and simulators')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {BUSINESS_AREAS.map((area, index) => (
              <div
                key={area.id}
                onMouseEnter={() => prefetchArea(area.id)}
                onFocus={() => prefetchArea(area.id)}
              >
                <AreaCard
                  index={index}
                  area={area}
                  progress={progress[area.id]}
                  onClick={() => handleAreaClick(area.id)}
                />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
