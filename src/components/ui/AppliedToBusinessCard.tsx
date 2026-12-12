/**
 * Tarjeta "Cómo aplicarlo en {empresa}" con modo omitir (Fase C).
 * Aditiva: se inserta en Concepto y Misiones sin alterar el flujo.
 */

import React from 'react';
import {
  BusinessContext,
  getAppliedExample,
  getSkipAlternative,
  getSkipExplanation
} from '../../utils/businessContext';
import { getMessageVariant } from '../../services/messageVariant';

interface AppliedToBusinessCardProps {
  areaId: string;
  context: BusinessContext;
  lessonTitle?: string;
  omitted?: boolean;
  onOmit?: () => void;
  compact?: boolean;
}

export const AppliedToBusinessCard: React.FC<AppliedToBusinessCardProps> = ({
  areaId,
  context,
  lessonTitle,
  omitted = false,
  onOmit,
  compact = false
}) => {
  const example = getAppliedExample(areaId, context);
  const variantMessage = getMessageVariant(areaId);

  return (
    <div className="bg-gradient-to-br from-electric-blue/10 to-violet/10 border border-electric-blue/30 rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="text-xs font-bold text-electric-blue uppercase tracking-wider">
          Aplicación real · {context.hasData ? context.businessName : 'sin datos de empresa'}
        </div>
        <span className="text-lg" aria-hidden="true">🎯</span>
      </div>

      <h3 className="text-lg font-bold text-white mb-2">
        Cómo aplicarlo en {context.businessName}
      </h3>
      <p className="text-sm text-gray-200 leading-relaxed">
        {example}
      </p>

      <p className="text-xs text-white/90 font-semibold mt-3 border-l-2 border-electric-blue/60 pl-3">
        {variantMessage.message}
        <span className="block text-[10px] text-gray-500 font-normal mt-0.5">
          Mensaje destacado · variante {variantMessage.variant}
        </span>
      </p>

      {lessonTitle && (
        <p className="text-[11px] text-gray-400 mt-2">
          Conectado con: {lessonTitle}
        </p>
      )}

      {omitted ? (
        <div className="mt-4 rounded-xl border border-amber-400/40 bg-amber-400/10 p-3 space-y-2">
          <div className="text-xs font-bold text-amber-300">Omisión registrada</div>
          <p className="text-xs text-amber-100/90 leading-relaxed">
            {getSkipExplanation(areaId)}
          </p>
          <p className="text-xs text-gray-300 leading-relaxed">
            <strong className="text-amber-300">Alternativa: </strong>
            {getSkipAlternative(areaId, context)}
          </p>
        </div>
      ) : (
        !compact && onOmit && (
          <button
            type="button"
            onClick={onOmit}
            className="mt-4 w-full py-2 rounded-xl border border-gray-600/70 text-xs font-bold text-gray-300 hover:border-amber-400/60 hover:text-amber-200 transition-all"
          >
            No aplica a mi negocio
          </button>
        )
      )}
    </div>
  );
};
