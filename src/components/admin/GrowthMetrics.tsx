import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabase';
import { MODULE_CATALOG, BUSINESS_AREAS, type AreaId } from '../../types';

interface Kpis {
  totalUsers: number;
  new7d: number;
  new30d: number;
  diagnostics: number;
  lessonsCompleted: number;
  modulesCompleted: number;
  activeLearners30d: number;
}

interface ModuleStat {
  moduleId: string;
  name: string;
  areaName: string;
  learners: number;
  completed: number;
  avgCompletion: number;
}

interface EventStat {
  event: string;
  label: string;
  count: number;
}

interface WeekBucket {
  label: string;
  count: number;
}

interface LearningFunnelStage {
  label: string;
  users: number;
  /** % respecto a la etapa anterior (null en la primera) */
  conversion: number | null;
}

const EVENT_LABELS: Record<string, string> = {
  signup_completed: 'Registro completado',
  login_completed: 'Inicio de sesión',
  diagnostic_completed: 'Diagnóstico IA completado',
  masterclass_generated: 'Masterclass IA generada',
  module_open: 'Módulo abierto',
  lesson_open: 'Lección abierta',
  pricing_plan_viewed: 'Plan visto',
  pricing_promo_activated: 'Promoción activada'
};

const FUNNEL_ORDER = [
  'signup_completed',
  'diagnostic_completed',
  'module_open',
  'lesson_open',
  'masterclass_generated'
];

const LEARNING_FUNNEL_ORDER: Array<{ event: string; label: string }> = [
  { event: 'diagnostic_completed', label: 'Diagnóstico completado' },
  { event: 'lesson_completed', label: '≥1 lección completada' },
  { event: 'quiz_completed', label: 'Quiz/evaluación aprobado' },
  { event: 'action_completed', label: 'Acción aplicada al negocio' }
];

const GrowthMetrics: React.FC = () => {
  const [kpis, setKpis] = useState<Kpis | null>(null);
  const [modules, setModules] = useState<ModuleStat[]>([]);
  const [events, setEvents] = useState<EventStat[]>([]);
  const [weeks, setWeeks] = useState<WeekBucket[]>([]);
  const [learningFunnel, setLearningFunnel] = useState<LearningFunnelStage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const since90d = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString();
        const [usersRes, diagRes, progressRes, eventsRes, learningRes] = await Promise.all([
          supabase.from('users').select('id, created_at').limit(10000),
          supabase.from('user_diagnostics').select('id', { count: 'exact', head: true }),
          supabase
            .from('user_progress')
            .select('user_id, module_id, status, completion_percentage, lessons_completed, last_accessed')
            .limit(20000),
          supabase
            .from('analytics_events')
            .select('event_name, created_at')
            .order('created_at', { ascending: false })
            .limit(10000),
          supabase
            .from('learning_events')
            .select('user_id, event_type')
            .gte('occurred_at', since90d)
            .limit(20000)
        ]);

        if (!mounted) return;
        if (usersRes.error) console.warn('growth: users', usersRes.error);
        if (diagRes.error) console.warn('growth: diagnostics', diagRes.error);
        if (progressRes.error) console.warn('growth: progress', progressRes.error);
        if (eventsRes.error) console.warn('growth: events', eventsRes.error);

        const now = Date.now();
        const dayMs = 24 * 60 * 60 * 1000;
        const users = (usersRes.data || []) as Array<{ id: string; created_at?: string }>;
        const createdTimes = users
          .map((u) => (u.created_at ? new Date(u.created_at).getTime() : NaN))
          .filter((t) => !Number.isNaN(t));

        // Signups por semana (últimas 8)
        const buckets: WeekBucket[] = [];
        for (let w = 7; w >= 0; w--) {
          const start = now - (w + 1) * 7 * dayMs;
          const end = now - w * 7 * dayMs;
          buckets.push({
            label: w === 0 ? 'Esta sem.' : `-${w * 7}d`,
            count: createdTimes.filter((t) => t >= start && t < end).length
          });
        }
        setWeeks(buckets);

        // Progreso por módulo
        const rows = (progressRes.data || []) as Array<{
          user_id?: string;
          module_id?: string;
          status?: string;
          completion_percentage?: number;
          lessons_completed?: unknown;
          last_accessed?: string;
        }>;

        const byModule = new Map<string, { learners: Set<string>; completed: number; pctSum: number; pctCount: number }>();
        let lessonsCompleted = 0;
        let modulesCompleted = 0;
        const active30 = new Set<string>();

        rows.forEach((r) => {
          const mid = r.module_id;
          if (!mid || mid.endsWith('-lab')) return;
          if (r.user_id && r.last_accessed && now - new Date(r.last_accessed).getTime() < 30 * dayMs) {
            active30.add(r.user_id);
          }
          const lc = Array.isArray(r.lessons_completed) ? r.lessons_completed.length : 0;
          lessonsCompleted += lc;
          const done = r.status === 'completed' || (Number(r.completion_percentage) || 0) >= 100;
          if (done) modulesCompleted++;

          const entry = byModule.get(mid) || { learners: new Set<string>(), completed: 0, pctSum: 0, pctCount: 0 };
          if (r.user_id) entry.learners.add(r.user_id);
          if (done) entry.completed++;
          entry.pctSum += Number(r.completion_percentage) || 0;
          entry.pctCount++;
          byModule.set(mid, entry);
        });

        const moduleStats: ModuleStat[] = Array.from(byModule.entries())
          .map(([moduleId, s]) => {
            const [areaKey] = moduleId.split('-');
            const areaId = areaKey as AreaId;
            const def = (MODULE_CATALOG[areaId] || []).find((m) => m.id === moduleId);
            const areaName = BUSINESS_AREAS.find((a) => a.id === areaId)?.name || areaKey;
            return {
              moduleId,
              name: def?.name || moduleId,
              areaName,
              learners: s.learners.size,
              completed: s.completed,
              avgCompletion: s.pctCount ? Math.round(s.pctSum / s.pctCount) : 0
            };
          })
          .sort((a, b) => b.learners - a.learners)
          .slice(0, 12);
        setModules(moduleStats);

        // Funnel de eventos
        const counts = new Map<string, number>();
        ((eventsRes.data || []) as Array<{ event_name?: string }>).forEach((e) => {
          if (e.event_name) counts.set(e.event_name, (counts.get(e.event_name) || 0) + 1);
        });
        setEvents(
          FUNNEL_ORDER.map((ev) => ({
            event: ev,
            label: EVENT_LABELS[ev] || ev,
            count: counts.get(ev) || 0
          }))
        );

        // Embudo de aprendizaje: usuarios únicos por etapa (learning_events, 90d)
        if (learningRes.error) console.warn('growth: learning_events', learningRes.error);
        const uniqueByEvent = new Map<string, Set<string>>();
        ((learningRes.data || []) as Array<{ user_id?: string | null; event_type?: string }>).forEach((e) => {
          if (!e.user_id || !e.event_type) return;
          const set = uniqueByEvent.get(e.event_type) || new Set<string>();
          set.add(e.user_id);
          uniqueByEvent.set(e.event_type, set);
        });
        let prevStageUsers = 0;
        setLearningFunnel(
          LEARNING_FUNNEL_ORDER.map(({ event, label }) => {
            const users = uniqueByEvent.get(event)?.size ?? 0;
            const stage: LearningFunnelStage = {
              label,
              users,
              conversion: prevStageUsers > 0 ? Math.round((users / prevStageUsers) * 100) : null
            };
            prevStageUsers = users;
            return stage;
          })
        );

        setKpis({
          totalUsers: users.length,
          new7d: createdTimes.filter((t) => now - t < 7 * dayMs).length,
          new30d: createdTimes.filter((t) => now - t < 30 * dayMs).length,
          diagnostics: diagRes.count ?? 0,
          lessonsCompleted,
          modulesCompleted,
          activeLearners30d: active30.size
        });
      } catch (e) {
        if (mounted) setError(e instanceof Error ? e.message : 'Error cargando métricas');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void load();
    return () => { mounted = false; };
  }, []);

  if (loading) {
    return (
      <div className="py-12 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-electric-blue mx-auto mb-3"></div>
        <p className="text-gray-400 text-sm">Calculando métricas de crecimiento...</p>
      </div>
    );
  }

  if (error) {
    return <p className="text-red-300 text-sm">{error}</p>;
  }

  const maxWeek = Math.max(...weeks.map((w) => w.count), 1);
  const maxFunnel = Math.max(...events.map((e) => e.count), 1);

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Usuarios totales', value: kpis?.totalUsers ?? '—', detail: `+${kpis?.new7d ?? 0} esta semana`, icon: '👥' },
          { title: 'Nuevos (30 días)', value: kpis?.new30d ?? '—', detail: 'Registros recientes', icon: '🆕' },
          { title: 'Diagnósticos IA', value: kpis?.diagnostics ?? '—', detail: 'Completados', icon: '🧠' },
          { title: 'Lecciones completadas', value: kpis?.lessonsCompleted ?? '—', detail: `${kpis?.modulesCompleted ?? 0} módulos terminados`, icon: '📖' },
          { title: 'Aprendices activos 30d', value: kpis?.activeLearners30d ?? '—', detail: 'Con actividad reciente', icon: '🔥' },
          { title: 'Módulos con progreso', value: modules.length, detail: 'De 24 disponibles', icon: '🗂️' }
        ].map((card, i) => (
          <div key={i} className="rounded-xl border border-gray-800 bg-gradient-to-br from-electric-blue/10 to-violet/10 p-5">
            <div className="flex items-center justify-between">
              <span className="text-2xl">{card.icon}</span>
            </div>
            <p className="text-3xl font-extrabold mt-3 text-white">{card.value}</p>
            <p className="text-xs text-gray-400 mt-1 font-medium">{card.title}</p>
            <p className="text-[11px] text-gray-500 mt-0.5">{card.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Registros por semana */}
        <section className="rounded-xl border border-gray-800 bg-dark-secondary p-5">
          <h3 className="text-lg font-bold text-white mb-4">Nuevos usuarios por semana</h3>
          <div className="flex items-end gap-2 h-40">
            {weeks.map((w) => (
              <div key={w.label} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] text-gray-400 font-mono">{w.count || ''}</span>
                <div
                  className="w-full rounded-t bg-gradient-to-t from-violet/60 to-electric-blue/60"
                  style={{ height: `${Math.max(4, (w.count / maxWeek) * 120)}px` }}
                  title={`${w.count} registros`}
                />
                <span className="text-[10px] text-gray-500">{w.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Funnel de eventos */}
        <section className="rounded-xl border border-gray-800 bg-dark-secondary p-5">
          <h3 className="text-lg font-bold text-white mb-4">Embudo de uso (eventos)</h3>
          <div className="space-y-3">
            {events.map((e) => (
              <div key={e.event}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-300">{e.label}</span>
                  <span className="text-white font-mono">{e.count}</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-electric-blue to-violet"
                    style={{ width: `${(e.count / maxFunnel) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-gray-500 mt-4">
            Los eventos se registran desde la instrumentación de analytics de la app.
          </p>
        </section>
      </div>

      {/* Embudo de aprendizaje: usuarios únicos por etapa (últimos 90 días) */}
      <section className="rounded-xl border border-gray-800 bg-dark-secondary p-5">
        <h3 className="text-lg font-bold text-white mb-1">Embudo de aprendizaje</h3>
        <p className="text-[11px] text-gray-500 mb-4">
          Usuarios únicos por etapa en los últimos 90 días — mide dónde abandonan.
        </p>
        {learningFunnel.every((s) => s.users === 0) ? (
          <p className="text-xs text-gray-400">Sin eventos de aprendizaje registrados aún.</p>
        ) : (
          <div className="space-y-3">
            {learningFunnel.map((stage, i) => {
              const maxUsers = Math.max(...learningFunnel.map((s) => s.users), 1);
              const dropOff =
                i > 0 && learningFunnel[i - 1].users > 0 && stage.users < learningFunnel[i - 1].users
                  ? Math.round((1 - stage.users / learningFunnel[i - 1].users) * 100)
                  : null;
              return (
                <div key={stage.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-300">
                      {i + 1}. {stage.label}
                      {dropOff !== null && dropOff > 0 && (
                        <span className="ml-2 text-amber-400/90 font-semibold">−{dropOff}% aquí</span>
                      )}
                    </span>
                    <span className="text-white font-mono">
                      {stage.users}
                      {stage.conversion !== null && (
                        <span className="text-gray-500 ml-1">({stage.conversion}% conv.)</span>
                      )}
                    </span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2.5">
                    <div
                      className="h-2.5 rounded-full bg-gradient-to-r from-emerald-500 via-electric-blue to-violet"
                      style={{ width: `${(stage.users / maxUsers) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Módulos más usados */}
      <section className="rounded-xl border border-gray-800 bg-dark-secondary p-5">
        <h3 className="text-lg font-bold text-white mb-4">Módulos más utilizados</h3>
        {modules.length === 0 ? (
          <p className="text-xs text-gray-400">Aún no hay progreso registrado en cursos.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-gray-500 uppercase border-b border-gray-800">
                <tr>
                  <th className="pb-3">Módulo</th>
                  <th className="pb-3">Área</th>
                  <th className="pb-3">Aprendices</th>
                  <th className="pb-3">Completados</th>
                  <th className="pb-3">Progreso prom.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {modules.map((m) => (
                  <tr key={m.moduleId}>
                    <td className="py-3 font-semibold text-white">{m.name}</td>
                    <td className="py-3 text-gray-400">{m.areaName}</td>
                    <td className="py-3 text-gray-300">{m.learners}</td>
                    <td className="py-3">
                      <span className={m.completed > 0 ? 'text-emerald-400 font-semibold' : 'text-gray-500'}>
                        {m.completed}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-800 rounded-full h-2">
                          <div className="bg-violet-500 h-2 rounded-full" style={{ width: `${m.avgCompletion}%` }} />
                        </div>
                        <span className="text-gray-400">{m.avgCompletion}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default GrowthMetrics;
