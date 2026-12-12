/* eslint-disable import/first */
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, useLocation, useNavigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { supabase } from './supabase';
import { isSupabaseConfigured } from './supabase';
import { SupabaseAuthProvider, useAuth } from './components/SupabaseAuthProvider';
import { ToastContainer, ToastProvider, useToast } from './components/ToastNotification';
import { cache, preloadCriticalRoutes, measurePerformance } from './utils/performance';
import { DiagnosticGeneratingView } from './components/DiagnosticGeneratingView';
import UserActivityForm from './components/UserActivityForm';
import AreaModuleCarousel from './components/AreaModuleCarousel';
import { PageLoader } from './components/ui/Skeletons';
import { Suspense } from 'react';
import { AppRoutes } from './routes';
import { DiagnosticResult } from './services/gemini';
import { flushLearningEventQueue, getCompanyIdForUser, recordLearningEvent, resolveCompanyId } from './services/learningEvents';
import { hasSavedGuestJourney, hasUserProfile, readGuestWorkshopProgress, readUserDiagnostic, readUserProfile, writeUserDiagnostic } from './utils/userScopedStorage';
import { LAB_ITEM_IDS, LAB_ITEMS_PER_AREA, labModuleId } from './services/labProgress';
import { BadgeNotification } from './components/ui/BadgeNotification';
import AppShell from './components/layout/AppShell';
import { AnimatePresence } from 'framer-motion';
import ScreenTransition from './components/ui/ScreenTransition';
import { MobileBottomNavigation } from './components/mobile/MobileBottomNavigation';

/** Items del Laboratorio completados como visitante: areaId → ['taller'|'simulador']. */
const readGuestLabItems = (): Record<string, string[]> => {
  try {
    const raw = window.localStorage.getItem('escala:learning-state:v1');
    const completions = raw ? JSON.parse(raw)?.state?.labCompletions || {} : {};
    const byArea: Record<string, string[]> = {};
    Object.keys(completions).forEach((key) => {
      const [itemRaw, areaId] = key.split(':');
      if (!areaId) return;
      const item = itemRaw === 'sim' ? 'simulador' : itemRaw;
      if (!(LAB_ITEM_IDS as readonly string[]).includes(item)) return;
      byArea[areaId] = Array.from(new Set([...(byArea[areaId] || []), item]));
    });
    return byArea;
  } catch {
    return {};
  }
};

const AppContent: React.FC = () => {
  const { user, loading, authError } = useAuth();
  const isRegisteredUser = Boolean(user?.email && !user.id.startsWith('guest_'));
  const navigate = useNavigate();
  const location = useLocation();
  const isFocusMode = /\/(lesson|quiz)(\/|$)/.test(location.pathname);
  const showGlobalNav = !isFocusMode && /^\/(dashboard|progress|mi-ruta|ruta|profile|modules|laboratorio|team|academia-procesos|contenido-admin|area)(\/|$)/.test(location.pathname);
  const [theme] = useState<string>(() => {
    try {
      return window.localStorage.getItem('escala:theme:v1') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const { success, error } = useToast();
  const claimedUserRef = React.useRef<string | null>(null);
  const [step, setStep] = useState<'welcome' | 'form' | 'generating' | 'result' | 'app'>(
    () => {
      if (location.pathname !== '/') return 'app';
      try {
        if (hasSavedGuestJourney()) return 'app';
        // Si viene con ?start=diagnostic, ir directo al formulario
        if (new URLSearchParams(location.search).get('start') === 'diagnostic') return 'form';
        // Si ya tiene perfil guardado, ir al formulario (para retomar)
        if (hasUserProfile()) return 'form';
        return 'app'; // Mostrar IntroPage (que ya está en la ruta '/')
      } catch {
        return new URLSearchParams(location.search).get('start') === 'diagnostic' ? 'form' : 'app';
      }
    }
  );
  const [userData, setUserData] = useState<{
    nombre: string;
    actividad: string;
    intereses: string;
    companyName?: string;
    employees?: string;
    learningArea?: string | string[];
    description?: string;
    goals?: string;
  } | null>(null);
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);
  const [generatingError, setGeneratingError] = useState<string | null>(null);

  useEffect(() => {
    measurePerformance('preload-routes', preloadCriticalRoutes);
    void flushLearningEventQueue();
  }, []);

  // Scroll al inicio en cada cambio de ruta (comportamiento de app real)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (location.pathname !== '/') {
      setStep('app');
    } else if (new URLSearchParams(location.search).get('start') === 'diagnostic') {
      setStep('form');
    } else if (hasSavedGuestJourney() || isRegisteredUser) {
      setStep('app');
    } else {
      try {
        if (hasUserProfile()) setStep('form');
        // else leave as 'app' to show IntroPage
      } catch {
        // If storage unavailable, show app (IntroPage)
      }
    }
  }, [location.pathname, location.search, isRegisteredUser]);


  const authErrorShownRef = React.useRef<string | null>(null);
  useEffect(() => {
    if (authError && authError !== authErrorShownRef.current) {
      authErrorShownRef.current = authError;
      error('Modo Local Resiliente', 'Operando con almacenamiento local');
    }
  }, [authError]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const cleanup = setInterval(() => {
      cache.cleanup();
    }, 10 * 60 * 1000); // Cada 10 minutos

    return () => clearInterval(cleanup);
  }, []);

  useEffect(() => {
    if (isSupabaseConfigured && !loading && !user) {
      // anonymous sign-in disabled; users must sign in with email/magic link
    }
  }, [user, loading]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!user?.email || user.id.startsWith('guest_') || claimedUserRef.current === user.id) return;

    const guestDiagnostic = readUserDiagnostic<DiagnosticResult>(null);
    const guestWorkshop = readGuestWorkshopProgress();
    const guestLabItems = readGuestLabItems();
    const profile: Record<string, any> = readUserProfile<Record<string, any>>();
    if (!guestDiagnostic && !guestWorkshop && Object.keys(guestLabItems).length === 0 && Object.keys(profile).length === 0) return;

    claimedUserRef.current = user.id;
    void (async () => {
      let syncFailed = false;
      if (guestDiagnostic) {
        writeUserDiagnostic(user.id, guestDiagnostic);
        try {
          const { data: existing } = await supabase
            .from('user_diagnostics')
            .select('business_type, main_challenge')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
            .limit(1)
            .maybeSingle();
          if (existing?.business_type !== guestDiagnostic.businessType || existing?.main_challenge !== guestDiagnostic.mainChallenge) {
            const { error: diagnosticError } = await supabase.from('user_diagnostics').insert({
              user_id: user.id,
              business_type: guestDiagnostic.businessType || profile.businessType || 'Negocio',
              main_challenge: guestDiagnostic.mainChallenge || profile.goals || 'Crecimiento',
              business_description: profile.description || profile.offer || guestDiagnostic.businessType || 'Diagnóstico visitante',
              executive_summary: guestDiagnostic.executiveSummary || null,
              generation_source: guestDiagnostic.generationSource || 'fallback',
              scalability_roadmap: guestDiagnostic.scalabilityRoadmap || [],
              recommended_modules: guestDiagnostic.recommendedModules || [],
              created_at: new Date().toISOString()
            });
            if (diagnosticError) syncFailed = true;
          }
        } catch (claimError) {
          syncFailed = true;
          console.warn('No se pudo reclamar el diagnóstico visitante', claimError);
        }
      }

      if (Object.keys(profile).length > 0) {
        try {
          const { error: profileError } = await supabase.from('profiles').upsert({
            id: user.id,
            full_name: profile.nombre || user.user_metadata?.display_name || null,
            company: profile.companyName || null,
            industry: profile.industry || null,
            employees_count: profile.employees || null,
            business_description: profile.description || profile.offer || null,
            goals: profile.goals || null,
            updated_at: new Date().toISOString()
          });
          if (profileError) syncFailed = true;
        } catch (claimError) {
          syncFailed = true;
          console.warn('No se pudo reclamar el perfil visitante', claimError);
        }
      }

      if (guestWorkshop) {
        try {
          const { data: existing } = await supabase
            .from('user_progress')
            .select('lessons_completed')
            .eq('user_id', user.id)
            .eq('module_id', guestWorkshop.moduleId)
            .maybeSingle();
          const lessonsCompleted = Array.from(new Set([
            ...(Array.isArray(existing?.lessons_completed) ? existing?.lessons_completed || [] : []),
            ...(guestWorkshop.completed ? [guestWorkshop.lessonId] : [])
          ]));
          const { error: progressError } = await supabase.from('user_progress').upsert({
            user_id: user.id,
            module_id: guestWorkshop.moduleId,
            status: guestWorkshop.completed ? 'completed' : 'in_progress',
            completion_percentage: guestWorkshop.completed ? 100 : 25,
            lessons_completed: lessonsCompleted,
            action_response: guestWorkshop.response,
            last_accessed: guestWorkshop.updatedAt,
            updated_at: guestWorkshop.updatedAt
          }, { onConflict: 'user_id,module_id' });
          if (progressError) syncFailed = true;
        } catch (claimError) {
          syncFailed = true;
          console.warn('No se pudo reclamar el progreso visitante', claimError);
        }
      }

      for (const [areaId, items] of Object.entries(guestLabItems)) {
        try {
          const { data: existing } = await supabase
            .from('user_progress')
            .select('lessons_completed')
            .eq('user_id', user.id)
            .eq('module_id', labModuleId(areaId))
            .maybeSingle();
          const merged = Array.from(new Set([
            ...(Array.isArray(existing?.lessons_completed)
              ? (existing?.lessons_completed || []).filter((i: any) => typeof i === 'string')
              : []),
            ...items
          ]));
          const pct = Math.round((merged.length / LAB_ITEMS_PER_AREA) * 100);
          const now = new Date().toISOString();
          const { error: labError } = await supabase.from('user_progress').upsert({
            user_id: user.id,
            module_id: labModuleId(areaId),
            status: merged.length >= LAB_ITEMS_PER_AREA ? 'completed' : 'in_progress',
            completion_percentage: pct,
            lessons_completed: merged,
            last_accessed: now,
            updated_at: now
          }, { onConflict: 'user_id,module_id' });
          if (labError) syncFailed = true;
        } catch (claimError) {
          syncFailed = true;
          console.warn('No se pudo reclamar el laboratorio visitante', claimError);
        }
      }

      if (!syncFailed) {
        try {
          window.localStorage.removeItem('escala:postAuthPath:v1');
        } catch {
          // Keep local recovery data if storage is unavailable.
        }
      }
    })();
  }, [user?.email, user?.id, user?.user_metadata?.display_name]);

  // Apply theme to document
  useEffect(() => {
    try {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      window.localStorage.setItem('escala:theme:v1', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Paso 3: Generando ruta IA (efecto en vez de IIFE en render)
  useEffect(() => {
    if (step !== 'generating') return;
    let mounted = true;
    setGeneratingError(null);

    (async () => {
      try {
        const { GeminiService } = await import('./services/gemini');
        const service = new GeminiService();
        const result = await service.analyzeBusiness(userData || {});

        if (!mounted) return;
        setDiagnosticResult(result);
        writeUserDiagnostic(null, result);
        if (user?.email && !user.id.startsWith('guest_')) writeUserDiagnostic(user.id, result);

        void import('./services/analytics').then(({ analytics }) =>
          analytics.trackEvent({
            companyId: resolveCompanyId(user),
            userId: user?.id,
            eventName: 'diagnostic_completed',
            eventProperties: {
              businessType: result.businessType,
              generationSource: result.generationSource || 'ai',
              isGuest: !(user?.email && !user.id.startsWith('guest_'))
            },
            pagePath: '/'
          })
        );

        if (user?.email && !user.id.startsWith('guest_')) {
          void supabase
            .from('user_diagnostics')
            .insert({
              user_id: user.id,
              business_type: result.businessType,
              main_challenge: result.mainChallenge,
              business_description: userData?.description || null,
              executive_summary: result.executiveSummary || null,
              generation_source: result.generationSource || 'ai',
              scalability_roadmap: result.scalabilityRoadmap,
              recommended_modules: result.recommendedModules,
              created_at: new Date().toISOString()
            })
            .then(({ error: persistError }) => {
              if (persistError) console.warn('Diagnóstico conservado localmente; falló su sincronización', persistError);
            });

          void recordLearningEvent({
            companyId: getCompanyIdForUser(user),
            userId: user.id,
            eventType: 'diagnostic_completed',
            eventProperties: {
              businessType: result.businessType,
              mainChallenge: result.mainChallenge,
              recommendedModules: result.recommendedModules
            }
          });
        }

        success('¡Ruta generada!', 'Tu plan ya está listo. Empieza con el primer taller.');
        setStep('app');
        navigate('/mi-ruta');
      } catch (e: any) {
        console.error('Error generating diagnostic:', e);
        if (!mounted) return;
        setGeneratingError(e?.message || 'Error al generar la ruta');
        error('Error IA', 'No se pudo generar la ruta. Intenta de nuevo.');
        setStep('form');
      }
    })();

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-electric-blue mx-auto mb-4"></div>
          <p className="text-gray-300">Cargando aplicación...</p>
        </div>
      </div>
    );
  }

  // Paso 1: Pantalla de bienvenida (ya no se usa - se eliminó el paso intermedio)
  // Los usuarios nuevos ven IntroPage directamente en la ruta '/'

  // Paso 2: Formulario usuario/actividad
  if (step === 'form') {
    // Try to prefill from localStorage so the user can complete incrementally
    const initial = hasUserProfile() ? readUserProfile() : undefined;

    return <UserActivityForm initial={initial} onSubmit={data => { setUserData(data); setStep('generating'); }} />;
  }

  if (step === 'generating') {
    return <DiagnosticGeneratingView error={generatingError} onRetry={() => setStep('form')} />;
  }

  // Paso 4: Mostrar ruta generada
  if (step === 'result' && diagnosticResult) {
    return (
      <div className="min-h-screen bg-dark-bg text-white flex flex-col items-center p-4">
        {/* Banner superior */}
        <div className="w-full max-w-md bg-dark-secondary rounded-xl shadow-lg py-6 px-4 mb-6 flex flex-col items-center border border-gray-800">
          <h2 className="text-2xl font-bold text-white mb-2">Ruta personalizada para {userData?.nombre}</h2>
          <p className="text-gray-300 text-sm">{diagnosticResult.businessType} - {diagnosticResult.mainChallenge}</p>
        </div>
        {/* Carrusel de módulos compactos */}
        <div className="w-full max-w-md mb-8">
          <AreaModuleCarousel items={diagnosticResult.scalabilityRoadmap} />
        </div>
        {/* Botón para generar otra ruta */}
        <button
          className="w-full max-w-md px-6 py-3 bg-gradient-to-r from-electric-blue to-violet text-white rounded-lg shadow hover:opacity-90 transition mt-4"
          onClick={() => setStep('form')}
        >
          Generar otra ruta
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      {/* Global UX overlays */}
      <BadgeNotification />

{showGlobalNav ? (
        <AppShell>
          <Suspense fallback={<PageLoader label="Cargando experiencia..." />}>
      <AnimatePresence mode="wait" initial={false}>
      <ScreenTransition key={location.pathname}>
      <AppRoutes location={location} isRegisteredUser={isRegisteredUser} loading={loading} />
      </ScreenTransition>
      </AnimatePresence>
      </Suspense>
        </AppShell>
      ) : (
        <Suspense fallback={<PageLoader label="Cargando experiencia..." />}>
      <AnimatePresence mode="wait" initial={false}>
      <ScreenTransition key={location.pathname}>
      <AppRoutes location={location} isRegisteredUser={isRegisteredUser} loading={loading} />
      </ScreenTransition>
      </AnimatePresence>
      </Suspense>
      )}
      {showGlobalNav && (
        <div className="lg:hidden">
          <MobileBottomNavigation />
        </div>
      )}
      {/* Contenedor de notificaciones toast */}
      <ToastContainer />
    </div>
  );
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

const App: React.FC = () => {
  return (
    <ToastProvider>
      <QueryClientProvider client={queryClient}>
        <SupabaseAuthProvider>
          <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <AppContent />
          </Router>
        </SupabaseAuthProvider>
      </QueryClientProvider>
    </ToastProvider>
  );
};

export default App;
