import React from 'react';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import type { Location } from 'react-router-dom';
import { useAuth } from './components/SupabaseAuthProvider';
import PlatformAdminRoute from './components/PlatformAdminRoute';
import SupabaseDiagnostic from './components/SupabaseDiagnostic';
import InteractiveLessonView from './components/learning/InteractiveLessonView';
import SupabaseQuizView from './components/SupabaseQuizView';
import IntroPage from './pages/IntroPage';
import { isModuleAvailable } from './types';
import { getModuleContent } from './data/moduleLoader';
import { hasPendingGuestReturn } from './utils/userScopedStorage';

const DashboardPage = React.lazy(() => import('./pages/DashboardPage'));
const AreaPage = React.lazy(() => import('./pages/AreaPage'));
const ProfilePage = React.lazy(() => import('./pages/ProfilePage'));
const ModulesPage = React.lazy(() => import('./pages/ModulesPage'));
const ProgressPage = React.lazy(() => import('./pages/ProgressPage'));
const ProcessAcademyPage = React.lazy(() => import('./pages/ProcessAcademyPage'));
const PublicDemoPage = React.lazy(() => import('./pages/PublicDemoPage'));
const AuthPage = React.lazy(() => import('./pages/AuthPage'));
const TeamPage = React.lazy(() => import('./pages/TeamPage'));
const PlatformAdminPage = React.lazy(() => import('./pages/PlatformAdminPage'));
const GuestJourneyPage = React.lazy(() => import('./pages/GuestJourneyPage'));
const QuickStartPage = React.lazy(() => import('./pages/QuickStartPage'));
const GuestProfilePage = React.lazy(() => import('./pages/GuestProfilePage'));
const SupabaseModulePage = React.lazy(() => import('./pages/SupabaseModulePage'));
const AdminFeedbackPanel = React.lazy(() => import('./pages/AdminFeedbackPanel'));
const ContentAdminPage = React.lazy(() => import('./pages/ContentAdminPage'));
const LaboratoryPage = React.lazy(() => import('./pages/LaboratoryPage'));
const PathPage = React.lazy(() => import('./pages/PathPage'));
const PricingPage = React.lazy(() => import('./pages/PricingPage'));
const PrivacyPage = React.lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = React.lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.TermsPage })));
const RefundPage = React.lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.RefundPage })));
const CertificatePage = React.lazy(() => import('./pages/CertificatePage'));
const CheckoutSuccessPage = React.lazy(() => import('./pages/CheckoutResultPage').then((m) => ({ default: m.CheckoutSuccessPage })));
const CheckoutCancelPage = React.lazy(() => import('./pages/CheckoutResultPage').then((m) => ({ default: m.CheckoutCancelPage })));
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'));

const LessonViewWrapper = () => {
  const { areaId, moduleId, lessonId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!moduleId || !lessonId || !areaId) return <Navigate to="/dashboard" replace />;
  if (moduleId && !isModuleAvailable(moduleId)) {
    return <Navigate to={`/area/${areaId}`} replace />;
  }

  const currentNum = Number(lessonId.replace(/\D/g, '')) || 1;
  const totalLessons = Math.max(1, getModuleContent(areaId, moduleId).lessons.length);
  const isGuest = !user || user.id.startsWith('guest_');
  const modulePath = isGuest ? '/mi-ruta' : `/area/${areaId}/module/${moduleId}`;

  return (
    <InteractiveLessonView
      areaId={areaId}
      moduleId={moduleId}
      lessonId={lessonId}
      onComplete={() => navigate(modulePath)}
      onNext={() => navigate(`/area/${areaId}/module/${moduleId}/lesson/lesson-${currentNum + 1}`)}
      onPrevious={() => currentNum > 1 ? navigate(`/area/${areaId}/module/${moduleId}/lesson/lesson-${currentNum - 1}`) : navigate(modulePath)}
      hasNext={currentNum < totalLessons}
      hasPrevious={currentNum > 1}
    />
  );
};

const QuizViewWrapper = () => {
  const { areaId, moduleId } = useParams();
  const navigate = useNavigate();

  if (!moduleId || !areaId) return <Navigate to="/dashboard" replace />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(`/area/${areaId}/module/${moduleId}`)}
        className="mb-6 flex items-center text-xs font-bold text-gray-400 hover:text-white transition-colors"
      >
        ← Volver al Módulo
      </button>
      <SupabaseQuizView
        moduleId={moduleId}
        onComplete={() => navigate(`/area/${areaId}/module/${moduleId}`)}
        onRetry={() => {}}
      />
    </div>
  );
};

const LegacyModuleRoute = () => {
  const { moduleId } = useParams();
  const targetAreaId = moduleId?.split('-')[0] || 'management';

  return <Navigate to={moduleId ? `/area/${targetAreaId}/module/${moduleId}` : '/dashboard'} replace />;
};

const LegacyLessonRoute = () => {
  const { moduleId, lessonId } = useParams();
  const targetAreaId = moduleId?.split('-')[0] || 'management';

  return <Navigate to={moduleId && lessonId ? `/area/${targetAreaId}/module/${moduleId}/lesson/${lessonId}` : '/dashboard'} replace />;
};

interface AppRoutesProps {
  location: Location;
  isRegisteredUser: boolean;
  loading: boolean;
}

export const AppRoutes: React.FC<AppRoutesProps> = ({ location, isRegisteredUser, loading }) => (
  <Routes location={location}>
    <Route path="/pricing" element={<PricingPage />} />
        <Route path="/planes" element={<PricingPage />} />
        <Route path="/presentacion" element={<IntroPage />} />
    <Route path="/privacidad" element={<PrivacyPage />} />
    <Route path="/terminos" element={<TermsPage />} />
    <Route path="/reembolsos" element={<RefundPage />} />
    <Route path="/checkout/exito" element={<CheckoutSuccessPage />} />
    <Route path="/checkout/cancelado" element={<CheckoutCancelPage />} />
    <Route path="/demo" element={<PublicDemoPage />} />
    <Route path="/mi-ruta" element={<GuestJourneyPage />} />
    <Route path="/ruta-rapida" element={<QuickStartPage />} />
    <Route path="/ruta" element={<PathPage />} />
    <Route path="/auth" element={<AuthPage />} />
    <Route path="/diagnostic" element={isRegisteredUser ? <SupabaseDiagnostic onComplete={() => {}} /> : <Navigate to="/" />} />
    <Route path="/dashboard" element={<DashboardPage />} />
    <Route path="/modules" element={<ModulesPage />} />
    <Route path="/laboratorio" element={<LaboratoryPage />} />
    <Route path="/laboratorio/taller/:areaId" element={<LaboratoryPage />} />
    <Route path="/laboratorio/simulador/:simId" element={<LaboratoryPage />} />
    <Route path="/progress" element={<ProgressPage />} />
    <Route path="/academia-procesos" element={isRegisteredUser ? <ProcessAcademyPage /> : <Navigate to="/" />} />
    <Route path="/area/:areaId" element={<AreaPage />} />
    <Route path="/module/:moduleId" element={<LegacyModuleRoute />} />
    <Route path="/module/:moduleId/lesson/:lessonId" element={<LegacyLessonRoute />} />
    <Route path="/area/:areaId/module/:moduleId" element={isRegisteredUser ? <SupabaseModulePage /> : <Navigate to="/mi-ruta" />} />
    <Route path="/area/:areaId/module/:moduleId/lesson/:lessonId" element={<LessonViewWrapper />} />
    <Route path="/area/:areaId/module/:moduleId/quiz" element={isRegisteredUser ? <QuizViewWrapper /> : <Navigate to="/mi-ruta" />} />
    <Route path="/certificado/:moduleId" element={<CertificatePage />} />
    <Route path="/profile" element={isRegisteredUser ? <ProfilePage /> : <GuestProfilePage />} />
    <Route path="/team" element={isRegisteredUser ? <TeamPage /> : <Navigate to="/auth?next=%2Fteam" />} />
    <Route path="/platform-admin" element={<PlatformAdminRoute><PlatformAdminPage /></PlatformAdminRoute>} />
    <Route path="/admin-feedback" element={<PlatformAdminRoute><AdminFeedbackPanel /></PlatformAdminRoute>} />
    <Route path="/contenido-admin" element={<PlatformAdminRoute><ContentAdminPage /></PlatformAdminRoute>} />
    <Route path="*" element={<NotFoundPage />} />
    <Route path="/" element={loading ? (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    ) : isRegisteredUser ? (
          <Navigate to={hasPendingGuestReturn() ? '/mi-ruta' : '/dashboard'} />
        ) : (
          <IntroPage />
        )} />
  </Routes>
);
