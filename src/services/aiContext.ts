import { supabase, isSupabaseConfigured } from '../supabase';
import { safeCallSoft } from '../utils/safeCall';
import { readUserDiagnostic, readUserProfile } from '../utils/userScopedStorage';
import type { DiagnosticResult } from './gemini';

/**
 * Contexto de negocio enriquecido para prompts de IA.
 * Combina: perfil de Supabase (profiles) + store de aprendizaje + diagnóstico.
 * Nunca lanza: cualquier fuente que falle se omite del contexto.
 */

interface ProfileRow {
  full_name?: string | null;
  company?: string | null;
  industry?: string | null;
  employees_count?: string | null;
  business_description?: string | null;
  goals?: string | null;
}

export interface BusinessProfileSnapshot {
  name?: string;
  company?: string;
  industry?: string;
  employees?: string;
  description?: string;
  goals?: string;
  businessType?: string;
  mainChallenge?: string;
  executiveSummary?: string;
}

const readLocalProfile = (): Record<string, any> => readUserProfile<Record<string, any>>();

/** Perfil completo del usuario/empresa para prompts y personalización. */
export const loadBusinessProfile = async (userId?: string): Promise<BusinessProfileSnapshot> => {
  const local = readLocalProfile();
  const diagnostic = readUserDiagnostic<DiagnosticResult>(userId || null) || readUserDiagnostic<DiagnosticResult>(null);
  const snapshot: BusinessProfileSnapshot = {
    businessType: diagnostic?.businessType,
    mainChallenge: diagnostic?.mainChallenge,
    executiveSummary: diagnostic?.executiveSummary
  };

  if (userId && isSupabaseConfigured) {
    const result = await safeCallSoft(async () => {
      const res = await supabase
        .from('profiles')
        .select('full_name, company, industry, employees_count, business_description, goals')
        .eq('id', userId)
        .maybeSingle();
      return res;
    }, { label: 'aiContext.profiles', timeoutMs: 6000, retries: 0 });

    if (result.ok && !result.value.error) {
      const row = (result.value.data || {}) as ProfileRow;
      snapshot.name = row.full_name || undefined;
      snapshot.company = row.company || undefined;
      snapshot.industry = row.industry || undefined;
      snapshot.employees = row.employees_count || undefined;
      snapshot.description = row.business_description || undefined;
      snapshot.goals = row.goals || undefined;
    }
  }

  // Fallback a datos locales del onboarding
  snapshot.company = snapshot.company || local.companyName;
  snapshot.industry = snapshot.industry || local.industry || local.businessType;
  snapshot.employees = snapshot.employees || local.employees;
  snapshot.description = snapshot.description || local.description || local.offer;
  snapshot.goals = snapshot.goals || local.goals;

  return snapshot;
};

/** Cadena de contexto lista para interpolar en prompts de Gemini. */
export const buildAIPromptContext = (profile: BusinessProfileSnapshot, storeFallback?: {
  businessName?: string;
  sector?: string;
  mainChallenge?: string;
}): string => {
  const parts: string[] = [];
  const businessName = profile.company || storeFallback?.businessName || profile.name;
  if (businessName) parts.push(`Empresa: ${businessName}`);
  const sector = profile.industry || storeFallback?.sector || profile.businessType;
  if (sector) parts.push(`Sector: ${sector}`);
  if (profile.employees) parts.push(`Equipo: ${profile.employees} personas`);
  if (profile.description) parts.push(`Qué hace: ${profile.description.slice(0, 220)}`);
  const challenge = profile.mainChallenge || storeFallback?.mainChallenge;
  if (challenge) parts.push(`Reto principal: ${challenge}`);
  if (profile.goals) parts.push(`Metas: ${profile.goals.slice(0, 160)}`);
  if (profile.executiveSummary) parts.push(`Diagnóstico: ${profile.executiveSummary.slice(0, 220)}`);
  return parts.join(' · ') || 'PyME en crecimiento';
};
