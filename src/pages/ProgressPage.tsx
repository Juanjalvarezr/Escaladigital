import React, { useMemo } from 'react';
import { getDailyChallenge } from '../services/dailyChallenge';
import { useLearningStore } from '../stores/useLearningStore';
import { ExpandableCard } from '../components/mobile/ExpandableCard';
import { motion } from 'framer-motion';
import { EmptyState } from '../components/ui/EmptyState';
import { formatDelta } from '../utils/outcomes';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileDown } from 'lucide-react';
import { BUSINESS_AREAS } from '../types';
import { useAuth } from '../components/SupabaseAuthProvider';
import { useDashboardData } from '../hooks/useDashboardData';
import { BusinessRadarChart } from '../components/interactive/BusinessRadarChart';
import { ExportReportModal } from '../components/ui/ExportReportModal';
import { createEmptyProgress } from '../services/progressService';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SpacedReviewCard from '../components/learning/SpacedReviewCard';

const ProgressPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showExportModal, setShowExportModal] = useState(false);
  const { 
    xp, 
    streakDays, 
    businessLevel, 
    learningTimeline, 
    badges,
    omittedTopics,
    weeklyTopicViews,
    dailyChallengeCompleted,
    completeDailyChallenge,
    businessName,
    sector,
    mainChallenge,
    outcomes,
    labCompletions
  } = useLearningStore();

  const isRegistered = Boolean(user?.email && !user.id.startsWith('guest_'));
  const { data: dashboardData } = useDashboardData(user?.id, isRegistered, labCompletions);
  const progress = dashboardData?.progress || createEmptyProgress();
  const diagnostic = dashboardData?.diagnostic || null;

  const radarScores: Record<string, number> = {};
  BUSINESS_AREAS.forEach((area) => {
    const p = progress[area.id];
    const total = p ? p.totalLessons + p.totalQuizzes : 1;
    const completed = p ? p.completedLessons + p.completedQuizzes : 0;
    radarScores[area.id] = total > 0 ? Math.min(100, Math.round((completed / total) * 100) + 15) : 20;
    if (diagnostic?.recommendedModules?.includes(area.id) && completed === 0) {
      radarScores[area.id] = 30;
    }
  });

  const unlockedBadges = badges.filter(b => b.unlockedAt);
  const views = Object.entries(weeklyTopicViews);
  const omitted = Object.entries(omittedTopics);
  const seenCount = views.length;
  const completedCount = views.filter(([, value]) => Boolean(value.completedAt)).length;
  const challenge = useMemo(
    () => getDailyChallenge(null, { businessName, sector, mainChallenge }),
    [businessName, sector, mainChallenge]
  );

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white pb-20 pt-6 px-4 sm:px-6 max-w-5xl mx-auto">
      <ExportReportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        diagnostic={diagnostic}
        businessName={businessName || user?.user_metadata?.company}
        userName={user?.user_metadata?.name || user?.user_metadata?.display_name || user?.email?.split('@')[0]}
      />
      <Breadcrumbs items={[{ label: 'Progreso' }]} className="mb-3" />
      <header className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black mb-1">Progreso & Radar 360°</h1>
          <p className="text-gray-400 text-sm">Tu madurez empresarial, timeline e informe ejecutivo</p>
        </div>
        <button
          type="button"
          onClick={() => setShowExportModal(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B223C] hover:bg-violet-600/30 border border-white/10 text-xs sm:text-sm font-bold text-white transition-colors"
        >
          <FileDown className="w-4 h-4 text-violet-400" />
          <span>Exportar Informe PDF</span>
        </button>
      </header>

      {/* Radar 360° + Resumen Ejecutivo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        <div className="lg:col-span-6">
          <BusinessRadarChart
            progressScores={radarScores}
            onAreaSelect={(areaId) => navigate(`/area/${areaId}`)}
          />
        </div>
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="bg-[#13182B] border border-white/10 rounded-2xl p-5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-electric-blue bg-electric-blue/10 px-2.5 py-0.5 rounded-full border border-electric-blue/25">
              {diagnostic?.executiveSummary ? 'Diagnóstico IA Activo' : 'Ruta de Escalamiento'}
            </span>
            <h2 className="text-lg font-bold text-white mt-3 mb-2">
              {diagnostic?.businessType || businessName || 'Panorama de tu Negocio'}
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              {diagnostic?.executiveSummary || 'Completa tu diagnóstico para obtener una radiografía personalizada de las 8 áreas de tu empresa.'}
            </p>
            {!diagnostic && (
              <button
                type="button"
                onClick={() => navigate('/?start=diagnostic')}
                className="mt-4 w-full sm:w-auto px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-bold text-white"
              >
                Generar mi ruta en 2 min →
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-dark-secondary border border-gray-800 rounded-2xl p-4 text-center"
        >
          <div className="text-3xl font-black text-electric-blue">{xp}</div>
          <div className="text-xs text-gray-400 mt-1">XP Total</div>
        </motion.div>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-dark-secondary border border-gray-800 rounded-2xl p-4 text-center"
        >
          <div className="text-3xl font-black text-emerald-400">{streakDays} 🔥</div>
          <div className="text-xs text-gray-400 mt-1">Días Racha</div>
        </motion.div>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-dark-secondary border border-gray-800 rounded-2xl p-4 text-center col-span-2"
        >
          <div className="text-3xl font-black text-cyan-300">{Object.keys(labCompletions || {}).length}<span className="text-base text-gray-500">/16</span></div>
          <div className="text-xs text-gray-400 mt-1">🧪 Items del Laboratorio</div>
        </motion.div>
      </div>

      {/* Micro-reto diario atado al contenido semanal */}
      <ExpandableCard
        title={challenge.title}
        icon="🎯"
        defaultExpanded={true}
        className="mb-4"
      >
        <p className="text-sm text-gray-200 leading-relaxed">{challenge.prompt}</p>
        {challenge.metric && (
          <p className="text-[11px] text-gray-400 mt-2">
            Métrica: {challenge.metric}{challenge.target ? ` · Objetivo: ${challenge.target} ${challenge.unit || ''}` : ''}
          </p>
        )}
        <button
          onClick={completeDailyChallenge}
          disabled={dailyChallengeCompleted}
          className="mt-3 w-full py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold disabled:opacity-50"
        >
          {dailyChallengeCompleted ? '✓ Reto completado hoy' : 'Marcar reto como completado (+50 XP)'}
        </button>
      </ExpandableCard>

      {/* Repaso espaciado: tarjetas vencidas para hoy */}
      <SpacedReviewCard />

      {/* Adopción de contenido semanal */}
      <ExpandableCard
        title={`Adopción de contenido (${completedCount}/${seenCount} vistos completados)`}
        icon="📈"
        className="mb-4"
      >
        <div className="grid grid-cols-3 gap-2 mb-3 text-center">
          <div className="rounded-xl bg-dark-bg p-2">
            <div className="text-lg font-black text-electric-blue">{seenCount}</div>
            <div className="text-[10px] text-gray-400">Vistos</div>
          </div>
          <div className="rounded-xl bg-dark-bg p-2">
            <div className="text-lg font-black text-emerald-400">{completedCount}</div>
            <div className="text-[10px] text-gray-400">Completados</div>
          </div>
          <div className="rounded-xl bg-dark-bg p-2">
            <div className="text-lg font-black text-amber-400">{omitted.length}</div>
            <div className="text-[10px] text-gray-400">Omitidos</div>
          </div>
        </div>
        {omitted.length > 0 ? (
          <div className="space-y-2">
            {omitted.map(([topicId, value]) => (
              <div key={topicId} className="rounded-xl border border-amber-400/30 bg-amber-400/5 p-3">
                <div className="text-xs font-bold text-amber-300">{value.areaId} · omisión registrada</div>
                <p className="text-[11px] text-gray-400 mt-1">{value.alternative}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500">Sin omisiones registradas.</p>
        )}
      </ExpandableCard>

      {/* Resultados reales registrados */}
      {Object.keys(outcomes).length > 0 && (
        <ExpandableCard
          title={`Resultados registrados (${Object.keys(outcomes).length})`}
          icon="📊"
          className="mb-4"
        >
          <div className="space-y-2">
            {Object.entries(outcomes).map(([key, record]) => {
              const delta = formatDelta(record.before, record.after);
              return (
                <div key={key} className="rounded-xl border border-emerald-400/30 bg-emerald-400/5 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] text-gray-400">{record.areaId || 'resultado'}</span>
                    <span className="text-sm font-black text-emerald-400">{delta.label}</span>
                  </div>
                  <div className="text-xs text-gray-200 mt-1">
                    Antes: {record.before} → Después: {record.after}
                  </div>
                  <div className="text-[10px] text-gray-500 mt-1">
                    {new Date(record.recordedAt).toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </div>
                </div>
              );
            })}
          </div>
        </ExpandableCard>
      )}

      {/* Level Card */}
      <ExpandableCard 
        title={`Nivel ${businessLevel.level}: ${businessLevel.title}`} 
        icon={businessLevel.badge}
        defaultExpanded={true}
        className="mb-4"
      >
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">XP Actual</span>
            <span className="text-white font-bold">{xp} XP</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Siguiente Nivel</span>
            <span className="text-violet font-bold">{businessLevel.nextLevelXp} XP</span>
          </div>
          <div className="bg-dark-bg rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(xp / businessLevel.nextLevelXp) * 100}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-violet to-electric-blue"
            />
          </div>
        </div>
      </ExpandableCard>

      {/* Badges */}
      <ExpandableCard 
        title={`Insignias (${unlockedBadges.length}/${badges.length})`} 
        icon="🏆"
        className="mb-4"
      >
        <div className="grid grid-cols-3 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`flex flex-col items-center p-3 rounded-xl border text-center ${
                badge.unlockedAt
                  ? 'border-amber-400/40 bg-amber-400/10'
                  : 'border-gray-800 bg-dark-secondary opacity-40 grayscale'
              }`}
            >
              <span className="text-2xl mb-1">{badge.emoji}</span>
              <span className="text-[10px] font-bold text-gray-300">{badge.name}</span>
            </div>
          ))}
        </div>
      </ExpandableCard>

      {/* Timeline */}
      {learningTimeline.length > 0 ? (
        <ExpandableCard 
          title="Timeline de Aprendizaje" 
          icon="📅"
        >
          <div className="space-y-3">
            {learningTimeline.slice(0, 10).map((event) => (
              <div key={event.id} className="flex items-center space-x-3 p-2 bg-dark-bg/50 rounded-lg">
                <span className="text-xl">{event.emoji}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{event.label}</div>
                  <div className="text-xs text-gray-500">
                    {new Date(event.date).toLocaleDateString('es', { day: '2-digit', month: 'short' })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ExpandableCard>
      ) : (
        <div className="rounded-2xl border border-gray-800 bg-dark-secondary/50 mb-4">
          <EmptyState
            areaId="management"
            title="Tu historia empieza hoy"
            description="Completa una lección o un reto diario para ver aquí tu evolución."
            actionLabel="Ir a mi ruta →"
            onAction={() => navigate('/mi-ruta')}
          />
        </div>
      )}

    </div>
  );
};

export default ProgressPage;
