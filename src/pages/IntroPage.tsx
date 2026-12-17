import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../components/SupabaseAuthProvider';
import { readUserDiagnostic } from '../utils/userScopedStorage';
import { resetUserDataStorage } from '../utils/storageReset';
import { DiagnosticResult } from '../services/gemini';
import AnimatedLinesBackground from '../components/ui/AnimatedLinesBackground';

const IntroPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showContent, setShowContent] = useState(false);
    const presentationMode = typeof window !== 'undefined' && window.location.pathname === '/presentacion';

    // Detectar si el usuario tiene diagnóstico guardado (regresa a la app)
    const hasSavedJourney = Boolean(readUserDiagnostic<DiagnosticResult>(null) || (user?.id ? readUserDiagnostic<DiagnosticResult>(user.id) : null));
    const isRegisteredUser = Boolean(user?.email && !user.id?.startsWith('guest_'));

    useEffect(() => {
      const timer = setTimeout(() => setShowContent(true), 100);
      return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
      // En la vista pública no se redirecciona: se presenta la app limpia.
      if (presentationMode) return;
      // Si ya hay usuario registrado, ir al dashboard
      if (isRegisteredUser) {
        navigate('/dashboard');
      }
      // Si tiene diagnóstico guardado, ir a su ruta
      else if (hasSavedJourney) {
        navigate('/mi-ruta');
      }
    }, [isRegisteredUser, hasSavedJourney, navigate, presentationMode]);

  const handleStart = () => {
        // En la vista pública, asegurar que no se carga ni se reutiliza
        // un avance guardado en este navegador: se limpia el progreso local
        // (conserva preferencias y guest_id) antes de crear el nuevo recorrido.
        if (presentationMode) {
          try {
            window.localStorage.removeItem('escala-reset:v1');
          } catch {
            // ignore
          }
          resetUserDataStorage();
        }
        // Ir directamente al formulario, sin pantalla intermedia
        navigate('/?start=diagnostic');
      };

    const handleQuickStart = () => {
        if (presentationMode) {
          try {
            window.localStorage.removeItem('escala-reset:v1');
          } catch {
            // ignore
          }
          resetUserDataStorage();
        }
        navigate('/ruta-rapida');
      };

  return (
    <div className="relative min-h-screen bg-[#070B16] text-white flex items-start sm:items-center justify-center p-4 py-8 sm:py-10 overflow-y-auto">
      {/* Background: degradado fluido animado + red de líneas */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <AnimatedLinesBackground />
        {/* Aurora: orbes grandes de color que derivan lentamente */}
        <motion.div
          animate={{ x: ['-10%', '15%', '-5%', '-10%'], y: ['-5%', '10%', '-10%', '-5%'], scale: [1, 1.2, 0.9, 1] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-1/4 -left-1/4 w-[70vmax] h-[70vmax] rounded-full bg-violet-700/25 blur-[120px]"
        />
        <motion.div
          animate={{ x: ['10%', '-15%', '5%', '10%'], y: ['5%', '-10%', '10%', '5%'], scale: [1, 0.85, 1.15, 1] }}
          transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          className="absolute -bottom-1/4 -right-1/4 w-[75vmax] h-[75vmax] rounded-full bg-cyan-600/20 blur-[130px]"
        />
        <motion.div
          animate={{ x: ['0%', '20%', '-15%', '0%'], y: ['10%', '-5%', '15%', '10%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[55vmax] h-[45vmax] rounded-full bg-indigo-600/20 blur-[110px]"
        />
        <motion.div
          animate={{ x: ['-15%', '10%', '0%', '-15%'], y: ['0%', '15%', '-10%', '0%'] }}
          transition={{ duration: 38, repeat: Infinity, ease: 'easeInOut', delay: 9 }}
          className="absolute top-0 right-0 w-[45vmax] h-[45vmax] rounded-full bg-fuchsia-600/15 blur-[100px]"
        />
        {/* Viñeta para legibilidad */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(4,6,12,0.75)_100%)]" />
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 max-w-6xl w-full">
        <div className="text-center">
                  {/* Vista pública: no carga avances guardados */}
                  {presentationMode && (
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-[11px] font-semibold text-amber-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                      Vista pública · No se cargan avances guardados
                    </div>
                  )}

                  {/* Logo + promesa */}
          <div className={`transform transition-all duration-1000 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl mb-4 sm:mb-6 shadow-2xl shadow-violet-900/50 hover:shadow-violet-500/40 transition-shadow duration-300"
            >
              <span className="text-3xl sm:text-4xl">🚀</span>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white leading-tight">
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                ESCALA
              </span>
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                DIGITAL
              </span>
            </h1>

            <p className="text-sm sm:text-lg md:text-xl text-gray-300 mt-4 sm:mt-5 max-w-2xl mx-auto leading-relaxed">
              La escuela de escalabilidad para dueños de negocio:
              <span className="text-violet-400 font-bold"> diagnóstico con IA</span>,
              <span className="text-blue-400 font-bold"> ruta personalizada</span> y
              <span className="text-cyan-400 font-bold"> práctica real</span>
                            <br className="hidden sm:block" />
                            <span className="sm:hidden"> </span>
                            en cursos, laboratorios y mentorías generadas para tu empresa
            </p>

            {/* Reassurance para quien no tiene experiencia */}
            <p className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-[11px] sm:text-xs font-semibold">
              <span aria-hidden="true">✓</span>
              Sin experiencia necesaria · 2 minutos
            </p>
          </div>

          {/* CTA primario: arriba del fold en móvil y escritorio */}
          <div className={`mt-5 sm:mt-7 flex justify-center transition-all duration-1000 delay-150 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <motion.button
              type="button"
              id="intro-start-btn"
                            onClick={handleQuickStart}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative w-full max-w-md overflow-hidden rounded-2xl border border-violet-400/40 bg-gradient-to-br from-violet-600/90 to-purple-700/90 p-4 sm:p-5 text-left shadow-2xl shadow-violet-900/40 hover:shadow-violet-500/30 transition-shadow"
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <div className="relative flex items-start gap-3">
                              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/15 border border-white/15 flex items-center justify-center text-xl flex-shrink-0">
                                ⚡
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-white font-black text-base sm:text-lg">Ruta rápida 2 min</span>
                                  <span className="text-[9px] font-black uppercase tracking-wider bg-white/20 text-white px-2 py-0.5 rounded-full">Para empezar</span>
                                </div>
                                <p className="text-violet-100/80 text-xs sm:text-sm mt-1 leading-relaxed">
                                  3 decisiones → ruta inicial y tu primer micro-taller
                                </p>
                                <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:gap-2.5 transition-all">
                                  Comenzar <span aria-hidden="true">→</span>
                                </div>
                              </div>
                            </div>
                          </motion.button>
                        </div>

                        <div className="mt-3 flex flex-col sm:flex-row items-center justify-center gap-1.5 text-[11px] sm:text-xs">
                          <span className="text-gray-500">¿Prefieres el diagnóstico IA completo?</span>
                          <button
                            type="button"
                            onClick={handleStart}
                            className="font-bold text-cyan-300 hover:text-white underline underline-offset-4 transition-colors"
                          >
                            5-7 min
                          </button>
                        </div>

          <p className="text-gray-500 text-[11px] sm:text-xs mt-3">
            Gratis · Sin tarjeta de crédito · Tus datos seguros
          </p>

          {/* Cómo funciona: 3 pasos visibles, compacto */}
          <div className={`mt-5 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-2 text-[11px] sm:text-xs text-gray-400 transition-all duration-1000 delay-300 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <span><strong className="text-white">1.</strong> Diagnóstico de tu negocio</span>
            <span className="text-gray-600 hidden sm:inline">→</span>
            <span><strong className="text-white">2.</strong> Tu ruta personalizada</span>
            <span className="text-gray-600 hidden sm:inline">→</span>
            <span><strong className="text-white">3.</strong> Practica con cursos, talleres y simuladores</span>
          </div>

          {/* Cards de beneficios */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 transition-all duration-1000 delay-500 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20 hover:bg-white/15 hover:border-violet-400/40 hover:shadow-2xl hover:shadow-violet-500/20 transition-colors duration-300 text-left"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-3">
                <span className="text-xl">🤖</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Diagnóstico IA completo</h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              5-7 min de preguntas sobre tu negocio → una ruta de escalabilidad personalizada
                            </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20 hover:bg-white/15 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-500/20 transition-colors duration-300 text-left"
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
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20 hover:bg-white/15 hover:border-purple-400/40 hover:shadow-2xl hover:shadow-purple-500/20 transition-colors duration-300 text-left"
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
          <div className={`flex flex-wrap justify-center gap-x-8 sm:gap-10 gap-y-4 mt-8 transition-all duration-1000 delay-700 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-violet-400 mb-1">2 min</div>
              <div className="text-gray-400 text-xs sm:text-sm">Para empezar</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1">8</div>
              <div className="text-gray-400 text-xs sm:text-sm">Pilares de negocio</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-green-400 mb-1">3</div>
              <div className="text-gray-400 text-xs sm:text-sm">Formatos: curso, taller, simulador</div>
            </div>
          </div>

          {/* Login secundario para usuarios existentes */}
          <div className={`mt-8 transition-all duration-1000 delay-900 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <button
              type="button"
              onClick={() => navigate('/auth')}
              className="text-xs sm:text-sm text-gray-400 hover:text-cyan-300 transition-colors underline underline-offset-4"
            >
              ¿Ya tienes cuenta? Inicia sesión aquí
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroPage;