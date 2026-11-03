import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Sparkles, Check, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  featureName?: string;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({
  isOpen,
  onClose,
  title = 'Desbloquea el Acceso Total a Escala Digital',
  description = 'Lleva tu negocio al siguiente nivel con las 8 áreas completas, simuladores ejecutivos y certificación.',
  featureName
}) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-lg bg-gradient-to-b from-dark-secondary via-dark-secondary to-dark-bg border border-violet-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-violet-900/40 z-10 overflow-hidden text-white"
        >
          {/* Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-violet-600/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-cyan-600/20 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors"
            aria-label="Cerrar ventana"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Icon Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Módulo Pro Exclusivo</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight mb-2">
            {title}
          </h2>

          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            {featureName ? (
              <span>
                Para acceder a <strong className="text-violet-300">{featureName}</strong> y a todos los recursos avanzados, actualiza tu cuenta al plan Pro.
              </span>
            ) : (
              description
            )}
          </p>

          {/* Feature Highlights */}
          <div className="bg-dark-bg/60 border border-gray-800/80 rounded-2xl p-4 space-y-2.5 mb-6">
            {[
              'Acceso sin límites a los 8 pilares de escalamiento',
              'Simuladores interactivos de margen, ventas y marketing',
              'Hoja de ruta viva actualizada semanalmente por IA',
              'Informe Ejecutivo en PDF descargable y certificados'
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-2.5 text-xs text-gray-200">
                <div className="w-4 h-4 rounded-full bg-violet-500/30 text-violet-300 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {/* Price preview & Call to Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div>
              <div className="text-xs text-gray-400">Desde tan solo</div>
              <div className="text-2xl font-black text-white">
                $29 <span className="text-xs text-gray-400 font-normal">USD / mes</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                navigate('/pricing');
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-extrabold text-sm shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 transition-all"
            >
              <span>Ver Planes y Desbloquear</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-4 text-[11px] text-gray-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Garantía de reembolso de 14 días • Cancela en cualquier momento</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

