import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2, AlertCircle, Wrench, TrendingUp, ListChecks, Lightbulb } from 'lucide-react';
import { geminiService, type LessonContent } from '../../services/gemini';
import { useLearningStore } from '../../stores/useLearningStore';
import { useAuth } from '../SupabaseAuthProvider';
import { loadBusinessProfile, buildAIPromptContext } from '../../services/aiContext';
import { loadGeneratedContent, saveGeneratedContent } from '../../services/aiContent';
import { findCuratedTopicFor, rateRepositoryTopic, registerRepositoryUsage } from '../../services/knowledgeRepository';
import { analytics } from '../../services/analytics';
import { resolveCompanyId } from '../../services/learningEvents';

interface AIMasterclassModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Área/pilar (nombre legible, p.ej. "Ventas"). */
  areaName: string;
  /** Tema de la misión. */
  topic: string;
}

const cacheKey = (area: string, topic: string) =>
  `escala:aimaster:${area.toLowerCase().replace(/\s+/g, '-')}:${topic.toLowerCase().replace(/\s+/g, '-').slice(0, 60)}`;

const readCache = (key: string): LessonContent | null => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as LessonContent) : null;
  } catch {
    return null;
  }
};

/**
 * Masterclass generativa: pide a la IA una lección experta para el sector
 * y negocio del usuario. Resultado cacheado en el dispositivo.
 */
const AIMasterclassModal: React.FC<AIMasterclassModalProps> = ({ isOpen, onClose, areaName, topic }) => {
  const { businessName, sector, mainChallenge, addXp } = useLearningStore();
  const { user } = useAuth();
  const registeredUserId = user?.email && !user.id.startsWith('guest_') ? user.id : undefined;
  const [content, setContent] = useState<LessonContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fromCache, setFromCache] = useState(false);
  const [rated, setRated] = useState<1 | -1 | null>(null);
  const [servedRepoTopicId, setServedRepoTopicId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    void analytics.trackEvent({
      companyId: resolveCompanyId(user),
      userId: user?.id,
      eventName: 'masterclass_open',
      eventProperties: { areaName, topic },
      pagePath: typeof window !== 'undefined' ? window.location.pathname : undefined
    });
    setRated(null);
    setServedRepoTopicId(null);
    let cancelled = false;
    const key = cacheKey(areaName, topic);

    const applyContent = (result: LessonContent, cached: boolean) => {
      if (cancelled) return;
      setContent(result);
      setFromCache(cached);
      setError(null);
    };

    const cached = readCache(key);
    if (cached) {
      applyContent(cached, true);
      return;
    }

    setLoading(true);
    setError(null);
    setFromCache(false);
    setContent(null);
    setRated(null);
    setServedRepoTopicId(null);

    (async () => {
      // 1) Caché local → 2) contenido ya generado en la nube → 3) tema curado del repo → 4) generar con IA
      if (registeredUserId) {
        const remote = await loadGeneratedContent(registeredUserId, areaName, topic);
        if (cancelled) return;
        if (remote) {
          applyContent(remote, true);
          try { window.localStorage.setItem(key, JSON.stringify(remote)); } catch { /* best-effort */ }
          setLoading(false);
          return;
        }
      }

      // Tema curado por un admin en la Librería Mayor: se sirve sin regenerar
      const curated = await findCuratedTopicFor(areaName, topic);
      if (cancelled) return;
      if (curated) {
        applyContent(curated.content, true);
        setServedRepoTopicId(curated.id);
        try { window.localStorage.setItem(key, JSON.stringify(curated.content)); } catch { /* best-effort */ }
        registerRepositoryUsage(curated.id);
        void analytics.trackEvent({
          companyId: resolveCompanyId(user),
          userId: user?.id,
          eventName: 'masterclass_served_curated',
          eventProperties: { areaName, topic, repositoryTopicId: curated.id },
          pagePath: typeof window !== 'undefined' ? window.location.pathname : undefined
        });
        setLoading(false);
        return;
      }

      const profile = await loadBusinessProfile(registeredUserId);
      if (cancelled) return;
      const context = buildAIPromptContext(profile, { businessName, sector, mainChallenge });

      try {
        const result = await geminiService.generateLessonContent(areaName, topic, context);
        if (cancelled) return;
        applyContent(result, false);
        try { window.localStorage.setItem(key, JSON.stringify(result)); } catch { /* best-effort */ }
        if (registeredUserId) void saveGeneratedContent(registeredUserId, areaName, topic, result);
        addXp(25, 'Masterclass IA generada');
        void analytics.trackEvent({
          companyId: resolveCompanyId(user),
          userId: user?.id,
          eventName: 'masterclass_generated',
          eventProperties: { areaName, topic },
          pagePath: typeof window !== 'undefined' ? window.location.pathname : undefined
        });
      } catch (e) {
        console.error('Error generando masterclass', e);
        if (!cancelled) setError('No se pudo generar la masterclass ahora. Intenta de nuevo en unos minutos.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, areaName, topic, registeredUserId]);

  const handleRate = (value: 1 | -1) => {
    if (rated) return;
    setRated(value);
    const score = value === 1 ? 5 : 2;
    void analytics.trackEvent({
      companyId: resolveCompanyId(user),
      userId: user?.id,
      eventName: 'content_rated',
      eventProperties: { areaName, topic, rating: score, repositoryTopicId: servedRepoTopicId },
      pagePath: typeof window !== 'undefined' ? window.location.pathname : undefined
    });
    if (servedRepoTopicId) void rateRepositoryTopic(servedRepoTopicId, score);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-dark-secondary border border-gray-700 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-2xl max-h-[88vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-dark-secondary/95 backdrop-blur border-b border-gray-800 px-5 py-4 flex items-start justify-between gap-3 z-10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-fuchsia-300 bg-fuchsia-500/15 border border-fuchsia-400/30 rounded-full px-2.5 py-1">
                  <Sparkles className="w-3 h-3" /> Masterclass IA · Experto en {areaName}
                </span>
                <h2 className="text-lg font-black text-white mt-2 leading-snug">{topic}</h2>
                {fromCache && <p className="text-[11px] text-gray-500 mt-0.5">Generada previamente · guardada en este dispositivo</p>}
              </div>
              <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-800 text-gray-400 hover:text-white transition-colors" aria-label="Cerrar">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {loading && (
                <div className="space-y-3 py-6">
                  <div className="animate-pulse flex items-center gap-2 text-sm text-fuchsia-300 font-bold">
                    <Sparkles className="w-4 h-4 animate-spin" /> Un experto en {areaName} está escribiendo tu masterclass…
                  </div>
                  {[100, 85, 70, 55].map((w) => (
                    <div key={w} className="h-3 rounded-full bg-gray-800 animate-pulse" style={{ width: `${w}%` }} />
                  ))}
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-sm text-red-300">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" /> {error}
                </div>
              )}

              {content && !loading && (
                <>
                  {content.summary && <p className="text-sm text-gray-300 leading-relaxed border-l-2 border-fuchsia-400/60 pl-3">{content.summary}</p>}

                  {content.whatIs && (
                    <Section icon={<Lightbulb className="w-4 h-4 text-amber-300" />} title="Qué es">
                      <p className="text-sm text-gray-300">{content.whatIs}</p>
                    </Section>
                  )}

                  {content.whyItMatters && (
                    <Section icon={<TrendingUp className="w-4 h-4 text-emerald-300" />} title="Por qué importa para tu negocio">
                      <p className="text-sm text-gray-300">{content.whyItMatters}</p>
                    </Section>
                  )}

                  {content.keyPoints?.length > 0 && (
                    <Section icon={<CheckCircle2 className="w-4 h-4 text-electric-blue" />} title="Ideas clave">
                      <ul className="space-y-1.5">
                        {content.keyPoints.map((p, i) => (
                          <li key={i} className="text-sm text-gray-300 flex gap-2">
                            <span className="text-electric-blue">•</span> {p}
                          </li>
                        ))}
                      </ul>
                    </Section>
                  )}

                  {content.howToApply?.length > 0 && (
                    <Section icon={<ListChecks className="w-4 h-4 text-violet-300" />} title="Cómo aplicarlo esta semana">
                      <ol className="space-y-2">
                        {content.howToApply.map((s, i) => (
                          <li key={i} className="text-sm text-gray-300 flex gap-2.5">
                            <span className="shrink-0 w-5 h-5 rounded-full bg-violet-500/20 border border-violet-400/40 text-violet-300 text-[10px] font-black flex items-center justify-center">{i + 1}</span>
                            {s}
                          </li>
                        ))}
                      </ol>
                    </Section>
                  )}

                  {content.realWorldExample && (
                    <Section icon={<Sparkles className="w-4 h-4 text-orange-300" />} title={`Caso real: ${content.realWorldExample.company}`}>
                      <div className="space-y-2 text-sm text-gray-300">
                        <p><strong className="text-gray-100">Situación:</strong> {content.realWorldExample.situation}</p>
                        <p><strong className="text-gray-100">Solución:</strong> {content.realWorldExample.solution}</p>
                        <p className="text-emerald-300"><strong>Resultado:</strong> {content.realWorldExample.result}</p>
                      </div>
                    </Section>
                  )}

                  {content.kpis?.length > 0 && (
                    <Section icon={<TrendingUp className="w-4 h-4 text-cyan-300" />} title="Métricas para medirlo">
                      <div className="space-y-1.5">
                        {content.kpis.slice(0, 4).map((k, i) => (
                          <div key={i} className="text-sm text-gray-300 bg-dark-tertiary/60 rounded-lg px-3 py-2">
                            <span className="font-bold text-white">{k.metric}</span>
                            {k.target ? <span className="text-cyan-300"> · meta: {k.target}</span> : null}
                          </div>
                        ))}
                      </div>
                    </Section>
                  )}

                  {content.tools?.length > 0 && (
                    <Section icon={<Wrench className="w-4 h-4 text-gray-300" />} title="Herramientas recomendadas">
                      <div className="space-y-2">
                        {content.tools.slice(0, 4).map((t, i) => (
                          <div key={i} className="text-sm bg-dark-tertiary/60 rounded-lg px-3 py-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-white">{t.name}</span>
                              <span className="text-[10px] uppercase font-bold text-gray-400">{t.price} · {t.difficulty}</span>
                            </div>
                            <p className="text-gray-400 text-xs mt-0.5">{t.why}</p>
                          </div>
                        ))}
                      </div>
                    </Section>
                  )}

                  {content.checklist?.length > 0 && (
                    <Section icon={<ListChecks className="w-4 h-4 text-emerald-300" />} title="Checklist de ejecución">
                      <ul className="space-y-1.5">
                        {content.checklist.slice(0, 6).map((c, i) => (
                          <li key={i} className="text-sm text-gray-300 flex gap-2">
                            <span className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${c.priority === 'critical' ? 'bg-red-400' : c.priority === 'important' ? 'bg-amber-400' : 'bg-gray-500'}`} />
                            {c.item}
                            {c.timeframe ? <span className="text-gray-500 text-xs">({c.timeframe})</span> : null}
                          </li>
                        ))}
                      </ul>
                    </Section>
                  )}

                  {/* Feedback del usuario: alimenta el rating_score del cerebro */}
                  {content && !loading && (
                    <div className="flex items-center justify-center gap-3 pt-2">
                      {!rated ? (
                        <>
                          <span className="text-xs text-gray-500">¿Te sirvió esta masterclass?</span>
                          <button
                            onClick={() => handleRate(1)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 transition-colors"
                          >
                            👍 Sí
                          </button>
                          <button
                            onClick={() => handleRate(-1)}
                            className="px-3 py-1.5 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-bold hover:bg-red-500/25 transition-colors"
                          >
                            👎 No
                          </button>
                        </>
                      ) : (
                        <span className="text-xs text-gray-500">
                          {rated === 1 ? '¡Gracias! Tu voto mejora el contenido de la comunidad.' : 'Gracias por tu opinión — lo tendremos en cuenta.'}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="text-[11px] text-gray-500 text-center pt-2">
                    Generado con IA a partir de tu perfil y sector. Verifica datos críticos antes de decidir.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Section: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <section>
    <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-300 mb-2">
      {icon} {title}
    </h3>
    {children}
  </section>
);

export default AIMasterclassModal;
