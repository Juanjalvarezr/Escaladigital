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
import { supabase } from '../supabase';
import { ArrowRight, BarChart3 } from 'lucide-react';
import { useLanguageStore } from '../stores/useLanguageStore';
import { ExpandableCard } from '../components/mobile/ExpandableCard';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguageStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const {
    markDailyVisit,
    learningTimeline,
    businessName,
    dailyChallengeCompleted,
    weeklyTopicViews,
    labCompletions,
    streakDays,
    lastActiveDate
  } = useLearningStore();
  const streakSentRef = React.useRef(false);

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
    markDailyVisit();
    if (dailyChallengeCompleted) return;
    const timer = window.setTimeout(() => {
      setShowDailyChallenge(true);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [dailyChallengeCompleted, markDailyVisit]);

  // Recordatorio de racha por email: racha ≥2, sin práctica hoy y pasada la hora pico.
  // El servidor re-verifica actividad real y deduplica por usuario.
  useEffect(() => {
    if (streakSentRef.current || !isRegisteredUser) return;
    const today = new Date().toISOString().split('T')[0];
    const hour = new Date().getHours();
    if (streakDays < 2 || lastActiveDate === today || hour < 17) return;
    streakSentRef.current = true;
    void (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;
        if (!token) return;
        await fetch('/api/streak-reminder', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ streakDays })
        });
      } catch {
        // silencioso: el recordatorio nunca debe romper la UX
      }
    })();
  }, [isRegisteredUser, streakDays, lastActiveDate]);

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

      {/* Modo Guiado: una decisión visible, todo lo demás progresivo */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-5">
        {/* 1. Header compacto: saludo + radar en una sola línea */}
        <header className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white truncate">
              {t('Hola', 'Hi')}, {firstName}
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 truncate">
              {businessName
                ? `${t('Construyendo', 'Building')} ${businessName}`
                : t('Un paso medible a la vez.', 'One measurable step at a time.')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/progress')}
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#13182B] hover:bg-[#1B223C] border border-white/10 text-[11px] font-bold text-gray-200 transition-colors"
          >
            <BarChart3 className="w-3.5 h-3.5 text-electric-blue" />
            <span className="hidden sm:inline">{t('Radar 360°', '360° Radar')}</span>
          </button>
        </header>

        {/* 2. Héroe: racha + siguiente paso (la única decisión del día) */}
        <section aria-labelledby="next-step-title" className="space-y-4">
          <StreakLevelWidget onOpenDailyChallenge={() => setShowDailyChallenge(true)} />

          <div className="rounded-3xl border border-violet-500/30 bg-gradient-to-br from-[#13182B] via-[#1B223C] to-[#13182B] p-4 sm:p-6 flex flex-col justify-between gap-4 shadow-xl">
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
                <>
                  <button
                    type="button"
                    onClick={() => navigate('/mi-ruta')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0B0F19]/60 hover:bg-[#1B223C] px-4 py-3 text-xs sm:text-sm font-bold text-gray-200 transition-colors"
                  >
                    <span>⚡ {t('Ver mi ruta completa', 'View my full roadmap')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/laboratorio')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0B0F19]/60 hover:bg-[#1B223C] px-4 py-3 text-xs sm:text-sm font-bold text-gray-200 transition-colors"
                  >
                    <span>🛠️ {t('Ir al laboratorio', 'Go to lab')}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <DailyRetentionWidget onOpenModal={() => setShowDailyChallenge(true)} />
        </section>

        {/* 3. Tira compacta de pilares (scroll horizontal, una fila) */}
        <section aria-label={t('Tus pilares', 'Your pillars')}>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-electric-blue" />
              {t('Tus pilares', 'Your pillars')}
            </h2>
            <span className="text-[11px] text-gray-500">
              {completedLessonsTotal > 0
                ? `${completedLessonsTotal} ${t('lecciones', 'lessons')}`
                : t('Toca un pilar para empezar', 'Tap a pillar to start')}
            </span>
          </div>
          <div className="flex gap-2.5 overflow-x-auto pb-2 hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            {BUSINESS_AREAS.map((area) => {
              const ap = progress[area.id];
              const pct = ap && ap.totalLessons > 0
                ? Math.round((ap.completedLessons / ap.totalLessons) * 100)
                : 0;
              const status = getAreaStatus(area.id);
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => handleAreaClick(area.id)}
                  onMouseEnter={() => prefetchArea(area.id)}
                  onFocus={() => prefetchArea(area.id)}
                  className="flex-shrink-0 w-[104px] rounded-2xl border border-white/10 bg-[#13182B] hover:border-violet-500/40 hover:bg-[#1B223C] p-3 text-left transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-lg">{area.icon}</span>
                    {status === 'Completado' && <span className="text-emerald-400 text-xs">✓</span>}
                  </div>
                  <div className="text-xs font-bold text-white truncate">{area.name}</div>
                  <div className="mt-1 h-1 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-electric-blue to-violet"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-[10px] text-gray-500">{pct}%</span>
                    <span className="text-[9px] font-bold text-gray-400 truncate max-w-[60px]">
                      {pct >= 100
                        ? t('Repasar', 'Review')
                        : pct > 0 && ap
                        ? `${t('Lección', 'Lesson')} ${ap.completedLessons + 1}`
                        : t('Empezar', 'Start')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Exploración bajo demanda: formatos y catálogo completo colapsados */}
        <ExpandableCard title={t('Explorar por formato', 'Explore by format')} icon="🧰" className="bg-[#13182B]/70">
          <FormatFilterPills
            value="todos"
            onChange={(f: ContentFormat | 'todos') => {
              if (f !== 'todos') navigate(`/laboratorio?format=${f}`);
            }}
          />
          <p className="text-[11px] text-gray-500 mt-3">
            {t('Cursos, talleres con entregable y simuladores de decisión.', 'Courses, workshops with deliverables and decision simulators.')}
          </p>
        </ExpandableCard>

        <ExpandableCard
          title={t('Ver los 8 pilares en detalle', 'View all 8 pillars in detail')}
          icon="🏗️"
          className="bg-[#13182B]/70"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 pt-1">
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
        </ExpandableCard>
      </main>
    </div>
  );
};

export default DashboardPage;
