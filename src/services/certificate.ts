/**
 * Lógica pura del certificado de finalización de módulo.
 * Extraída de CertificatePage para mantener la página delgada y testeable.
 */

export interface CertificateProgress {
  status?: string | null;
  completion_percentage?: number | null;
  lessons_completed?: string[] | null;
  updated_at?: string | null;
}

export interface CertificateProfile {
  full_name?: string | null;
  display_name?: string | null;
}

/** Un módulo está completado si el estado es 'completed' o el porcentaje llega a 100. */
export const isModuleCompleted = (progress: CertificateProgress | null | undefined): boolean =>
  progress?.status === 'completed' ||
  (Number(progress?.completion_percentage) || 0) >= 100;

/** ID público del certificado: MODULEID-USERID8 en mayúsculas. */
export const buildCertificateId = (moduleId: string | undefined, userId: string | undefined): string =>
  `${(moduleId || '').toUpperCase()}-${(userId || '').slice(0, 8).toUpperCase()}`;

/**
 * Nombre a mostrar en el certificado: perfil > metadata > prefijo del email > genérico.
 */
export const resolveStudentName = (
  profile: CertificateProfile | null | undefined,
  metadata: Record<string, unknown> | null | undefined,
  email: string | null | undefined
): string => {
  const meta = (metadata || {}) as { full_name?: string; name?: string };
  return (
    profile?.full_name ||
    profile?.display_name ||
    meta.full_name ||
    meta.name ||
    (email ? email.split('@')[0] : 'Estudiante')
  );
};
