import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Download, Sparkles, Building2, CheckCircle2, Target, Calendar } from 'lucide-react';
import { DiagnosticResult } from '../../services/gemini';
import { BUSINESS_AREAS } from '../../types';

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  diagnostic: DiagnosticResult | null;
  businessName?: string;
  userName?: string;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  isOpen,
  onClose,
  diagnostic,
  businessName = 'Mi Empresa',
  userName = 'Líder Empresarial'
}) => {
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const today = new Date().toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop (hidden during print) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-sm print:hidden"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl bg-dark-secondary border border-gray-800 rounded-3xl p-4 sm:p-8 z-10 max-h-[92vh] flex flex-col text-white print:border-none print:bg-white print:text-black print:p-0 print:max-h-none print:shadow-none"
        >
          {/* Header Action Bar (hidden in print) */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-800 print:hidden">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                <span>📄</span> Informe Ejecutivo de Escalabilidad
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Vista previa oficial lista para exportar o guardar en PDF.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir / Guardar en PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-white rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Document Content */}
          <div
            ref={printRef}
            className="overflow-y-auto pr-2 space-y-6 text-gray-200 print:overflow-visible print:text-black print:space-y-6"
          >
            {/* Document Header & Branding */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-violet-950/40 via-dark-bg to-purple-950/40 border border-violet-500/30 print:bg-gray-50 print:border-gray-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-violet-400 font-extrabold text-sm tracking-wider uppercase print:text-indigo-700">
                    <Sparkles className="w-4 h-4" />
                    <span>Escala Digital • Business Intelligence</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white mt-1 print:text-black">
                    {businessName || 'Empresa'}
                  </h1>
                  <p className="text-xs text-gray-400 print:text-gray-600 mt-0.5">
                    Preparado para: <strong className="text-gray-200 print:text-black">{userName}</strong>
                  </p>
                </div>
                <div className="text-right sm:text-right">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-bg/80 border border-gray-800 text-xs text-gray-300 print:bg-white print:border-gray-300 print:text-black">
                    <Calendar className="w-3.5 h-3.5 text-violet-400 print:text-indigo-600" />
                    <span>{today}</span>
                  </div>
                  <div className="text-[11px] text-gray-500 print:text-gray-600 mt-1">
                    Giro: {diagnostic?.businessType || 'General'}
                  </div>
                </div>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="bg-dark-bg/70 border border-gray-800/80 rounded-2xl p-6 print:bg-white print:border-gray-300">
              <h3 className="text-base font-extrabold text-white mb-2 flex items-center gap-2 print:text-black">
                <Target className="w-4 h-4 text-violet-400 print:text-indigo-600" />
                <span>1. Resumen Ejecutivo y Reto Principal</span>
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed print:text-gray-800">
                {diagnostic?.executiveSummary ||
                  `El negocio presenta oportunidades clave para escalar a través de la digitalización y sistematización de procesos. El desafío primordial detectado es: "${diagnostic?.mainChallenge || 'Optimización operativa y comercial'}".`}
              </p>
            </div>

            {/* Scalability Roadmap Phases */}
            <div className="bg-dark-bg/70 border border-gray-800/80 rounded-2xl p-6 print:bg-white print:border-gray-300">
              <h3 className="text-base font-extrabold text-white mb-4 flex items-center gap-2 print:text-black">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 print:text-emerald-700" />
                <span>2. Hoja de Ruta de Escalabilidad Recomendada</span>
              </h3>

              {diagnostic?.scalabilityRoadmap && diagnostic.scalabilityRoadmap.length > 0 ? (
                <div className="space-y-4">
                  {diagnostic.scalabilityRoadmap.map((phase, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-dark-secondary/80 border border-gray-800 print:bg-gray-50 print:border-gray-200"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-sm text-white print:text-black">
                          {phase.phase || `Fase ${idx + 1}`}
                        </h4>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 print:text-indigo-700">
                          Prioridad {phase.priority || "media"}
                        </span>
                      </div>
                      <p className="text-xs text-gray-300 print:text-gray-700 mt-1 leading-relaxed">
                        {phase.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 print:text-gray-600">
                  La ruta personalizada se sincronizará automáticamente al completar el diagnóstico de madurez.
                </p>
              )}
            </div>

            {/* Recommended Business Pillars */}
            <div className="bg-dark-bg/70 border border-gray-800/80 rounded-2xl p-6 print:bg-white print:border-gray-300">
              <h3 className="text-base font-extrabold text-white mb-3 flex items-center gap-2 print:text-black">
                <Building2 className="w-4 h-4 text-cyan-400 print:text-cyan-700" />
                <span>3. Pilares Estratégicos Prioritarios</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {diagnostic?.recommendedModules && diagnostic.recommendedModules.length > 0
                  ? diagnostic.recommendedModules.map((modId, i) => {
                      const area = BUSINESS_AREAS.find((a) => a.id === modId);
                      return (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-dark-secondary/60 border border-gray-800 flex items-center gap-3 print:bg-gray-50 print:border-gray-200"
                        >
                          <span className="text-xl">{area?.icon || '📌'}</span>
                          <div>
                            <div className="font-bold text-xs text-white print:text-black">{area?.name || modId}</div>
                            <div className="text-[11px] text-gray-400 print:text-gray-600">{area?.description || 'Pilar clave'}</div>
                          </div>
                        </div>
                      );
                    })
                  : BUSINESS_AREAS.slice(0, 4).map((area, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-dark-secondary/60 border border-gray-800 flex items-center gap-3 print:bg-gray-50 print:border-gray-200"
                      >
                        <span className="text-xl">{area.icon}</span>
                        <div>
                          <div className="font-bold text-xs text-white print:text-black">{area.name}</div>
                          <div className="text-[11px] text-gray-400 print:text-gray-600">{area.description}</div>
                        </div>
                      </div>
                    ))}
              </div>
            </div>

            {/* Document Footer */}
            <div className="pt-4 border-t border-gray-800 text-center text-[11px] text-gray-500 print:text-gray-600">
              Generado con la plataforma inteligente Escala Digital • Confidencial para uso interno empresarial
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
