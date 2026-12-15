import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/SupabaseAuthProvider';
import { MODULE_CATALOG, BUSINESS_AREAS, isModuleAvailable, type AreaId } from '../types';
import { supabase } from '../supabase';
import { LESSONS_PER_MODULE } from '../data/courseConfig';
import {
  buildCertificateId,
  isModuleCompleted,
  resolveStudentName,
  type CertificateProgress
} from '../services/certificate';

const CertificatePage: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState<CertificateProgress | null>(null);
  const [userName, setUserName] = useState('');

  const areaId = (moduleId?.split('-')[0] || '') as AreaId;
  const moduleDef = MODULE_CATALOG[areaId]?.find((m) => m.id === moduleId);
  const area = BUSINESS_AREAS.find((a) => a.id === areaId);

  useEffect(() => {
    if (!user) {
      navigate(`/auth?next=${encodeURIComponent(`/certificado/${moduleId || ''}`)}`, { replace: true });
      return;
    }
    if (!moduleId || !moduleDef || !isModuleAvailable(moduleId)) {
      navigate('/dashboard', { replace: true });
      return;
    }

    let mounted = true;
    (async () => {
      try {
        const [progressRes, profileRes] = await Promise.all([
          supabase
            .from('user_progress')
            .select('status, completion_percentage, lessons_completed, updated_at')
            .eq('user_id', user.id)
            .eq('module_id', moduleId)
            .maybeSingle(),
          supabase
            .from('profiles')
            .select('full_name, display_name')
            .eq('id', user.id)
            .maybeSingle()
        ]);

        if (!mounted) return;

        setProgress((progressRes.data as CertificateProgress) || null);

        setUserName(resolveStudentName(profileRes.data, user.user_metadata, user.email));
      } catch (e) {
        console.warn('Error cargando certificado', e);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => { mounted = false; };
  }, [user, moduleId, moduleDef, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center p-6">
        <div className="w-full max-w-2xl animate-pulse">
          <div className="rounded-3xl border border-gray-800 bg-dark-secondary p-10 space-y-6">
            <div className="h-6 w-40 mx-auto rounded bg-gray-800" />
            <div className="h-10 w-3/4 mx-auto rounded bg-gray-800" />
            <div className="h-4 w-1/2 mx-auto rounded bg-gray-800/70" />
            <div className="flex justify-center gap-4 pt-6">
              <div className="h-12 w-32 rounded-xl bg-gray-800" />
              <div className="h-12 w-32 rounded-xl bg-gray-800/70" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isCompleted = isModuleCompleted(progress);

  const lessonsDone = Array.isArray(progress?.lessons_completed)
    ? progress!.lessons_completed!.length
    : 0;
  const pct = Math.min(100, Math.round((Number(progress?.completion_percentage) || 0)));

  const certDate = progress?.updated_at
    ? new Date(progress.updated_at).toLocaleDateString('es-CO', {
        year: 'numeric', month: 'long', day: 'numeric'
      })
    : new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });

  const certId = buildCertificateId(moduleId, user?.id);

  if (!isCompleted) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-dark-secondary rounded-2xl border border-gray-700 p-8 text-center">
          <div className="text-5xl mb-4">🏅</div>
          <h1 className="text-2xl font-bold text-white mb-2">Aún no es momento</h1>
          <p className="text-gray-400 mb-6">
            Completa todas las lecciones de <span className="text-white font-medium">{moduleDef?.name}</span> para desbloquear tu certificado.
          </p>
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Progreso</span>
              <span>{lessonsDone}/{LESSONS_PER_MODULE} lecciones</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className="h-3 rounded-full bg-violet transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate(`/area/${areaId}/module/${moduleId}`)}
              className="px-5 py-2.5 bg-violet text-white font-semibold rounded-lg hover:bg-violet/90 transition-colors"
            >
              Continuar módulo
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-5 py-2.5 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg print:bg-white">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #certificate-print, #certificate-print * { visibility: visible; }
          #certificate-print {
            position: fixed !important;
            inset: 0;
            width: 100%;
            height: 100%;
            margin: 0;
            box-shadow: none !important;
          }
          @page { size: landscape; margin: 0; }
        }
      `}</style>

      {/* Barra de acciones (no se imprime) */}
      <div className="print:hidden sticky top-0 z-10 bg-dark-bg/90 backdrop-blur border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            ← Volver
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="px-5 py-2 bg-gradient-to-r from-violet to-electric-blue text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              🖨️ Descargar / Imprimir PDF
            </button>
          </div>
        </div>
      </div>

      {/* Certificado */}
      <div className="flex items-center justify-center p-6 print:p-0">
        <div
          id="certificate-print"
          className="relative w-full max-w-4xl aspect-[1.414/1] bg-gradient-to-br from-[#0f0a1e] via-[#1a1030] to-[#0d1526] rounded-2xl shadow-2xl overflow-hidden print:rounded-none print:shadow-none"
          style={{ minHeight: '70vh' }}
        >
          {/* Marcos decorativos */}
          <div className="absolute inset-3 rounded-xl border-2 border-violet/50" />
          <div className="absolute inset-5 rounded-lg border border-electric-blue/30" />
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-violet/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-electric-blue/20 rounded-full blur-3xl" />

          <div className="relative h-full flex flex-col items-center justify-center text-center px-5 sm:px-12 py-10">
            <div className="text-violet text-[10px] sm:text-sm font-bold tracking-[0.3em] uppercase mb-2">
              Escala Digital
            </div>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-violet to-transparent mb-6" />

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mb-2 tracking-wide">
              CERTIFICADO DE FINALIZACIÓN
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm mb-8">
              {area?.name ? `Pilar: ${area.name} · ` : ''}Módulo {moduleDef?.name}
            </p>

            <p className="text-gray-400 mb-2 text-sm">Se otorga el presente certificado a</p>
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet to-electric-blue mb-2 break-words max-w-full">
              {userName}
            </div>
            <p className="text-gray-300 max-w-xl mb-8">
              por completar satisfactoriamente todas las lecciones del módulo
              <span className="text-white font-semibold"> “{moduleDef?.name}”</span>,
              demostrando dominio de los conceptos y herramientas aplicadas a su negocio.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 w-full max-w-2xl mt-auto text-center sm:text-left">
              <div>
                <div className="text-gray-500 text-xs mb-1">Fecha de emisión</div>
                <div className="text-white font-semibold">{certDate}</div>
              </div>
              <div>
                <div className="w-40 border-b border-gray-600 mb-1 mx-auto sm:mx-0" />
                <div className="text-gray-500 text-xs">Equipo Escala Digital</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs mb-1">ID de verificación</div>
                <div className="text-electric-blue font-mono text-xs sm:text-sm break-all">{certId}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificatePage;
