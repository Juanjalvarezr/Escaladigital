import React, { useState } from 'react';
import { Copy, Check, Volume2, VolumeX, Sparkles, Clock, Award } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';

interface LessonQuickTakeawayProps {
  title: string;
  summary: string;
  keyPoints?: string[];
  areaName: string;
  xpReward?: number;
  readTimeMinutes?: number;
}

export const LessonQuickTakeaway: React.FC<LessonQuickTakeawayProps> = ({
  title,
  summary,
  keyPoints = [],
  areaName,
  xpReward = 100,
  readTimeMinutes = 4
}) => {
  const [copied, setCopied] = useState(false);
  const [soundOn, setSoundOn] = useState(() => soundEffects.isEnabled());

  const handleCopy = async () => {
    soundEffects.playTap();
    const textToCopy = `📌 *Escala Digital — Resumen Ejecutivo*\n\n*Pilar:* ${areaName}\n*Lección:* ${title}\n\n*Concepto Clave:*\n${summary}\n\n*Puntos de Acción:*\n${keyPoints.map(p => `• ${p}`).join('\n')}\n\nGenerado en Escala Digital`;
    
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      soundEffects.playSuccess();
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // fallback
    }
  };

  const handleToggleSound = () => {
    const newState = soundEffects.toggleSound();
    setSoundOn(newState);
  };

  return (
    <div className="bg-gradient-to-br from-dark-secondary via-dark-tertiary to-dark-secondary border border-gray-800 rounded-3xl p-5 sm:p-6 mb-6 shadow-xl relative overflow-hidden">
      {/* Top micro bar */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-800/80">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 bg-dark-bg/80 px-2.5 py-1 rounded-full border border-gray-800">
            <Clock className="w-3 h-3 text-cyan-400" />
            <span>{readTimeMinutes} min de foco</span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
            <Award className="w-3 h-3 text-amber-400" />
            <span>+{xpReward} XP al finalizar</span>
          </div>
        </div>

        {/* Audio feedback toggle */}
        <button
          type="button"
          onClick={handleToggleSound}
          title={soundOn ? 'Sonidos activados (click para silenciar)' : 'Sonidos silenciados (click para activar)'}
          className={`p-2 rounded-xl border transition-all text-xs flex items-center gap-1.5 ${
            soundOn
              ? 'border-violet-500/40 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20'
              : 'border-gray-800 bg-dark-bg text-gray-500 hover:text-gray-300'
          }`}
        >
          {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline text-[11px] font-medium">{soundOn ? 'Audio ON' : 'Audio OFF'}</span>
        </button>
      </div>

      {/* Main content */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-electric-blue uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ficha Rápida Ejecutiva</span>
          </div>
          <h4 className="text-base sm:text-lg font-black text-white">{title}</h4>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
            {summary}
          </p>
        </div>

        {/* Copy button */}
        <button
          type="button"
          onClick={handleCopy}
          className={`shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md self-start ${
            copied
              ? 'bg-emerald-500 text-white'
              : 'bg-dark-tertiary hover:bg-violet/20 text-gray-200 hover:text-white border border-gray-700 hover:border-violet-500/50'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>¡Copiado al portapapeles!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-violet-400" />
              <span>Copiar Resumen para el Equipo</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
