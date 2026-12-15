import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLearningStore } from '../../stores/useLearningStore';
import { ExpandableCard } from '../mobile/ExpandableCard';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

const MAX_REVIEW = 5;

/**
 * Repaso espaciado: tarjetas cuya nextReviewDate ya venció.
 * Práctica sin presión de nota — cada respuesta ajusta el intervalo
 * vía reviewFlashcard (1 → 3 → ×2 días).
 */
const SpacedReviewCard: React.FC = () => {
  const { flashcards, reviewFlashcard } = useLearningStore();
  const [session, setSession] = useState<{ index: number; correct: number; answered: boolean; selected: number | null } | null>(null);

  const dueCards = useMemo(() => {
    const now = Date.now();
    return flashcards
      .filter(card => new Date(card.nextReviewDate).getTime() <= now)
      .sort((a, b) => new Date(a.nextReviewDate).getTime() - new Date(b.nextReviewDate).getTime())
      .slice(0, MAX_REVIEW);
  }, [flashcards]);

  const upcoming = flashcards.length - dueCards.length;
  const current = session ? dueCards[session.index] : null;
  const finished = session !== null && session.index >= dueCards.length;

  const start = () => setSession({ index: 0, correct: 0, answered: false, selected: null });

  const answer = (optionIndex: number) => {
    if (!session || session.answered || !current) return;
    const isCorrect = current.correctIndex === optionIndex;
    reviewFlashcard(current.id, isCorrect);
    setSession({ ...session, answered: true, selected: optionIndex, correct: session.correct + (isCorrect ? 1 : 0) });
  };

  const next = () => {
    if (!session) return;
    setSession({ ...session, index: session.index + 1, answered: false, selected: null });
  };

  return (
    <ExpandableCard
      title={`Repaso espaciado (${dueCards.length} para hoy)`}
      icon="🔄"
      className="mb-4"
    >
      {!session && (
        <div>
          <p className="text-sm text-gray-300 leading-relaxed">
            {dueCards.length > 0
              ? `${dueCards.length} tarjeta${dueCards.length === 1 ? '' : 's'} lista${dueCards.length === 1 ? '' : 's'} para repasar. Acertar las reprograma más adelante; fallar las trae de vuelta mañana.`
              : 'No tienes repasos pendientes. Tu cerebro descansa — vuelve mañana.'}
          </p>
          {upcoming > 0 && (
            <p className="text-[11px] text-gray-500 mt-2">{upcoming} tarjeta{upcoming === 1 ? '' : 's'} programada{upcoming === 1 ? '' : 's'} para fechas futuras.</p>
          )}
          {dueCards.length > 0 && (
            <button
              type="button"
              onClick={start}
              className="mt-3 w-full py-2.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-xs font-bold hover:bg-cyan-500/30 transition"
            >
              Iniciar repaso ({Math.min(dueCards.length, MAX_REVIEW)} tarjetas)
            </button>
          )}
        </div>
      )}

      {session && !finished && current && (
        <div>
          <div className="flex items-center justify-between text-[11px] text-gray-400 mb-2">
            <span>Tarjeta {session.index + 1} de {dueCards.length}</span>
            <span className="text-cyan-300 font-bold">✓ {session.correct}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + session.index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-sm font-bold text-white leading-relaxed mb-3">{current.question}</p>
              {current.options && current.options.length > 0 ? (
                <div className="space-y-2">
                  {current.options.map((option, i) => {
                    const isCorrectOption = current.correctIndex === i;
                    const isSelected = session.selected === i;
                    let cls = 'border-gray-700 bg-dark-bg text-gray-200 hover:border-cyan-400/50';
                    if (session.answered) {
                      if (isCorrectOption) cls = 'border-emerald-400/60 bg-emerald-500/10 text-emerald-200';
                      else if (isSelected) cls = 'border-red-400/60 bg-red-500/10 text-red-200';
                      else cls = 'border-gray-800 bg-dark-bg text-gray-500';
                    }
                    return (
                      <button
                        key={i}
                        type="button"
                        disabled={session.answered}
                        onClick={() => answer(i)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition ${cls}`}
                      >
                        <span className="mr-2 font-black">{String.fromCharCode(65 + i)}.</span>
                        {option}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <button
                  type="button"
                  disabled={session.answered}
                  onClick={() => answer(0)}
                  className="w-full py-2.5 rounded-xl border border-cyan-400/40 bg-cyan-500/10 text-cyan-200 text-xs font-bold"
                >
                  Mostrar respuesta
                </button>
              )}

              {session.answered && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
                  <div className={`flex items-center gap-2 text-xs font-bold ${current.correctIndex === session.selected ? 'text-emerald-400' : 'text-red-400'}`}>
                    {current.correctIndex === session.selected ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    {current.correctIndex === session.selected ? 'Correcto' : 'Incorrecto'}
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1.5 leading-relaxed">{current.explanation}</p>
                  <button
                    type="button"
                    onClick={next}
                    className="mt-3 w-full py-2.5 rounded-xl bg-electric-blue text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-90 transition"
                  >
                    {session.index + 1 >= dueCards.length ? 'Ver resumen' : 'Siguiente tarjeta'} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {finished && session && (
        <div className="text-center py-2">
          <div className="text-3xl mb-2">🎉</div>
          <p className="text-sm font-bold text-white">Repaso completado</p>
          <p className="text-xs text-gray-400 mt-1">
            {session.correct}/{dueCards.length} correctas — lo que fallaste vuelve mañana.
          </p>
          <button
            type="button"
            onClick={() => setSession(null)}
            className="mt-4 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-gray-700 text-gray-300 text-xs font-bold hover:bg-dark-tertiary transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Volver
          </button>
        </div>
      )}
    </ExpandableCard>
  );
};

export default SpacedReviewCard;
