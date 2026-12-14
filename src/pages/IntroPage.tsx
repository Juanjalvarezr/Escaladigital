import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../components/SupabaseAuthProvider';
import { readUserDiagnostic } from '../utils/userScopedStorage';
import { DiagnosticResult } from '../services/gemini';
import QuickStartPanel from '../components/QuickStartPanel';

const IntroPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showContent, setShowContent] = useState(false);

  // Detectar si el usuario tiene diagnóstico guardado (regresa a la app)
  const hasSavedJourney = Boolean(readUserDiagnostic<DiagnosticResult>(null) || (user?.id ? readUserDiagnostic<DiagnosticResult>(user.id) : null));
  const isRegisteredUser = Boolean(user?.email && !user.id?.startsWith('guest_'));

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Si ya hay usuario registrado, ir al dashboard
    if (isRegisteredUser) {
      navigate('/dashboard');
    }
    // Si tiene diagnóstico guardado, ir a su ruta
    else if (hasSavedJourney) {
      navigate('/mi-ruta');
    }
  }, [isRegisteredUser, hasSavedJourney, navigate]);

  const handleStart = () => {
    // Ir directamente al formulario, sin pantalla intermedia
    navigate('/?start=diagnostic');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-start sm:items-center justify-center p-4 py-10 overflow-y-auto">
      {/* Background animado */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-violet-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 max-w-6xl w-full">
        <div className="text-center">
          {/* Logo */}
          <div className={`transform transition-all duration-1000 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl mb-6 sm:mb-8 shadow-2xl shadow-violet-900/50 hover:shadow-violet-500/40 transition-shadow duration-300"
            >
              <span className="text-4xl">🚀</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-4 sm:mb-6 leading-tight">
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                ESCALA
              </span>
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                DIGITAL
              </span>
            </h1>
            
            <p className="text-base sm:text-xl md:text-2xl text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed">
              La escuela de escalabilidad para dueños de negocio:
              <span className="text-violet-400 font-bold"> diagnóstico con IA</span>,
              <span className="text-blue-400 font-bold"> ruta personalizada</span> y
              <span className="text-cyan-400 font-bold"> práctica real</span>
              <br />
              en cursos, laboratorios y mentorías generadas para tu empresa
            </p>
          </div>

          {/* Cards de beneficios */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-14 transition-all duration-1000 delay-300 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 sm:p-6 border border-white/20 hover:bg-white/15 hover:border-violet-400/40 hover:shadow-2xl hover:shadow-violet-500/20 transition-colors duration-300 text-left"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-3">
                <span className="text-xl">🤖</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Diagnóstico IA</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                2 minutos de preguntas sobre tu negocio → una ruta de escalabilidad única
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 sm:p-6 border border-white/20 hover:bg-white/15 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-500/20 transition-colors duration-300 text-left"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-3">
                <span className="text-xl">📈</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Aprende Haciendo</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Talleres con entregable, simuladores de decisión y masterclasses IA por tema
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 sm:p-6 border border-white/20 hover:bg-white/15 hover:border-purple-400/40 hover:shadow-2xl hover:shadow-purple-500/20 transition-colors duration-300 text-left"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-3">
                <span className="text-xl">⚡</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Un Plan, No Caos</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                8 pilares de negocio ordenados por fase: sabes siempre cuál es tu siguiente paso
              </p>
            </motion.div>
          </div>

          {/* Propuesta de valor honesta (sin métricas inventadas) */}
          <div className={`flex flex-wrap justify-center gap-6 sm:gap-10 mb-10 sm:mb-14 transition-all duration-1000 delay-500 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-violet-400 mb-1">2 min</div>
              <div className="text-gray-400 text-xs sm:text-sm">Para empezar</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-blue-400 mb-1">8</div>
              <div className="text-gray-400 text-xs sm:text-sm">Pilares de negocio</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-green-400 mb-1">3</div>
              <div className="text-gray-400 text-xs sm:text-sm">Formatos: curso, taller, simulador</div>
            </div>
          </div>

          {/* Elige tu camino: una decisión clara, no dos CTAs confusos */}
          <div className={`transition-all duration-1000 delay-700 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray-500 mb-3">
              Elige cómo empezar
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto">
              {/* Camino recomendado: diagnóstico IA */}
              <motion.button
                type="button"
                id="intro-start-btn"
                onClick={handleStart}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden rounded-2xl border border-violet-400/40 bg-gradient-to-br from-violet-600/90 to-purple-700/90 p-5 sm:p-6 text-left shadow-2xl shadow-violet-900/40 hover:shadow-violet-500/30 transition-shadow"
              >
                <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">🤖</span>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 text-white px-2 py-0.5 rounded-full">Recomendado</span>
                </div>
                <div className="text-white font-black text-base sm:text-lg">Diagnóstico IA</div>
                <p className="text-violet-100/80 text-xs sm:text-sm mt-1 leading-relaxed">
                  Preguntas guiadas sobre tu negocio → ruta precisa y personalizada
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:gap-2.5 transition-all">
                  Comenzar <span>→</span>
                </div>
              </motion.button>

              {/* Camino rápido: sin IA */}
              <motion.button
                type="button"
                onClick={() => document.getElementById('quick-start')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group rounded-2xl border border-cyan-400/30 bg-white/5 backdrop-blur-lg p-5 sm:p-6 text-left hover:bg-white/10 hover:border-cyan-300/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">⚡</span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-cyan-300">Sin formulario</span>
                </div>
                <div className="text-white font-black text-base sm:text-lg">Ruta rápida</div>
                <p className="text-gray-300 text-xs sm:text-sm mt-1 leading-relaxed">
                  3 toques: tu sector + tu reto → ruta inmediata, sin preguntas largas
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 group-hover:gap-2.5 transition-all">
                  Elegir aquí <span>↓</span>
                </div>
              </motion.button>
            </div>

            <p className="text-gray-500 text-[11px] sm:text-xs mt-4">
              Gratis • Sin tarjeta de crédito • Tus datos seguros
            </p>

            {/* Cómo funciona: 3 pasos visibles */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2 mt-4 text-[11px] sm:text-xs text-gray-400">
              <span><strong className="text-white">1.</strong> Diagnóstico de tu negocio</span>
              <span className="text-gray-600 hidden sm:inline">→</span>
              <span><strong className="text-white">2.</strong> Tu ruta personalizada</span>
              <span className="text-gray-600 hidden sm:inline">→</span>
              <span><strong className="text-white">3.</strong> Practica con cursos, talleres y simuladores</span>
            </div>

            {/* Login secundario para usuarios existentes */}
            <button
              type="button"
              onClick={() => navigate('/auth')}
              className="mt-4 text-xs sm:text-sm text-gray-400 hover:text-cyan-300 transition-colors underline underline-offset-4"
            >
              ¿Ya tienes cuenta? Inicia sesión aquí
            </button>
          </div>

          <QuickStartPanel />
        </div>
      </div>
    </div>
  );
};

export default IntroPage;
