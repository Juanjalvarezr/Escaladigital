import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../components/SupabaseAuthProvider';
import { supabase } from '../supabase';
import { BUSINESS_AREAS } from '../types';
import { readUserProfile, writeUserProfile } from '../utils/userScopedStorage';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLearningStore } from '../stores/useLearningStore';
import { ArrowRight, BarChart3, Check, Radar } from 'lucide-react';
import Breadcrumbs from '../components/ui/Breadcrumbs';

interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  company: string;
  industry: string;
  role: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
  // Extended fields captured from onboarding
  employees_count?: string | number;
  learning_areas?: string[];
  goals?: string;
  business_description?: string;
  business_type?: string;
  business_stage?: string;
  niche?: string;
  offer?: string;
  ideal_client?: string;
  time_available?: string;
}

interface UserSettings {
  notifications_enabled: boolean;
  email_notifications: boolean;
  language: string;
  theme: string;
  daily_goal_minutes: number;
}

const inputClass =
  'w-full h-11 px-3 bg-[#0B0F19] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition';

const Card: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className = '', id }) => (
  <div id={id} className={`rounded-2xl border border-white/10 bg-[#13182B] ${className}`}>{children}</div>
);

const SectionTitle: React.FC<{ step: string; title: string; hint?: string }> = ({ step, title, hint }) => (
  <div className="flex items-start gap-3 mb-4">
    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-[11px] font-black flex items-center justify-center">
      {step}
    </span>
    <div>
      <h3 className="text-sm font-bold text-white">{title}</h3>
      {hint && <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">{hint}</p>}
    </div>
  </div>
);

const Field: React.FC<{ label: string; hint?: string; children: React.ReactNode; className?: string }> = ({
  label,
  hint,
  children,
  className = ''
}) => (
  <div className={className}>
    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">{label}</label>
    {children}
    {hint && <p className="text-[10px] text-gray-500 mt-1">{hint}</p>}
  </div>
);

const Toggle: React.FC<{
  checked: boolean;
  onChange: (value: boolean) => void;
  title: string;
  description: string;
}> = ({ checked, onChange, title, description }) => (
  <div className="flex items-start justify-between gap-4 py-3">
    <div className="min-w-0">
      <p className="text-sm font-medium text-white">{title}</p>
      <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">{description}</p>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={title}
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 mt-0.5 ${
        checked ? 'bg-violet-500' : 'bg-white/10'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : ''
        }`}
      />
    </button>
  </div>
);

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const { xp, streakDays, businessLevel } = useLearningStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [settings, setSettings] = useState<UserSettings>({
    notifications_enabled: true,
    email_notifications: true,
    language: 'es',
    theme: 'light',
    daily_goal_minutes: 30
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveState, setSaveState] = useState<'idle' | 'saved'>('idle');
  const saveTimer = useRef<number | null>(null);

  const getInitialTab = (): 'profile' | 'settings' | 'progress' => {
    const tabParam = new URLSearchParams(location.search).get('tab');
    if (tabParam === 'settings' || tabParam === 'progress' || tabParam === 'profile') {
      return tabParam;
    }
    return 'profile';
  };

  const [activeTab, setActiveTab] = useState<'profile' | 'settings' | 'progress'>(getInitialTab);

  useEffect(() => {
    const tabParam = new URLSearchParams(location.search).get('tab');
    if (tabParam === 'settings' || tabParam === 'progress' || tabParam === 'profile') {
      setActiveTab(tabParam);
    }
  }, [location.search]);

  const [areaProgress, setAreaProgress] = useState<Record<string, number>>({});

  const readLocalBusinessProfile = () => readUserProfile();

  const saveLocalBusinessProfile = (data: Partial<UserProfile>) => {
    try {
      const current = readLocalBusinessProfile();
      writeUserProfile({
        ...current,
        ...data,
        businessType: data.business_type,
        businessStage: data.business_stage,
        niche: data.niche,
        offer: data.offer,
        idealClient: data.ideal_client,
        timeAvailable: data.time_available
      });
    } catch {
      // Local persistence is optional and should not block profile editing.
    }
  };

  const markSaved = () => {
    setSaveState('saved');
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => setSaveState('idle'), 2500);
  };

  useEffect(() => {
    return () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    loadProfile();
    loadSettings();
    loadAreaProgress();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, navigate]);

  const loadAreaProgress = async () => {
    if (!user) return;
    try {
      const { data, error } = await supabase
        .from('user_progress')
        .select('module_id, completion_percentage')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })
        .limit(200);

      if (error) {
        console.error('Error loading area progress:', error);
        return;
      }

      const sums: Record<string, { total: number; count: number }> = {};
      (data || []).forEach((row: any) => {
        const moduleId = row.module_id || '';
        const areaId = moduleId.split('-')[0] || 'other';
        if (!sums[areaId]) sums[areaId] = { total: 0, count: 0 };
        const pct = typeof row.completion_percentage === 'number' ? row.completion_percentage : 0;
        sums[areaId].total += pct;
        sums[areaId].count += 1;
      });

      const result: Record<string, number> = {};
      Object.keys(sums).forEach(areaId => {
        const s = sums[areaId];
        result[areaId] = s.count ? Math.round(s.total / s.count) : 0;
      });

      // ensure all BUSINESS_AREAS present
      BUSINESS_AREAS.forEach(a => { if (result[a.id] === undefined) result[a.id] = 0; });

      setAreaProgress(result);
    } catch (err) {
      console.error('Error computing area progress:', err);
    }
  };

  const loadProfile = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading profile:', error);
        return;
      }

      if (data) {
        const local = readLocalBusinessProfile();
        setProfile({
          ...data,
          business_type: local.businessType || '',
          business_stage: local.businessStage || '',
          niche: local.niche || '',
          offer: local.offer || '',
          ideal_client: local.idealClient || '',
          time_available: local.timeAvailable || ''
        } as UserProfile);
      } else {
        // Crear perfil inicial
        const newProfile = {
          id: user.id,
          email: user.email || '',
          full_name: user.user_metadata?.full_name || '',
          company: user.user_metadata?.company || '',
          industry: user.user_metadata?.industry || '',
          role: user.user_metadata?.role || '',
          avatar_url: user.user_metadata?.avatar_url || '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };

        const { error: insertError } = await supabase
          .from('profiles')
          .insert(newProfile);

        if (insertError) {
          console.error('Error creating profile:', insertError);
        } else {
          const local = readLocalBusinessProfile();
          setProfile({
            ...newProfile,
            business_type: local.businessType || '',
            business_stage: local.businessStage || '',
            niche: local.niche || '',
            offer: local.offer || '',
            ideal_client: local.idealClient || '',
            time_available: local.timeAvailable || ''
          });
        }
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSettings = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading settings:', error);
        return;
      }

      if (data) {
        setSettings(data as UserSettings);
      } else {
        // Crear configuración inicial
        const { error: insertError } = await supabase
          .from('user_settings')
          .insert({
            user_id: user.id,
            ...settings
          });

        if (insertError) {
          console.error('Error creating settings:', insertError);
        }
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const saveProfile = async () => {
    if (!profile || !user) return;

    setSaving(true);
    try {
      saveLocalBusinessProfile(profile);
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: profile.full_name,
          company: profile.company,
          industry: profile.industry,
          role: profile.role,
          avatar_url: profile.avatar_url,
          employees_count: profile.employees_count,
          learning_areas: profile.learning_areas,
          business_description: profile.business_description,
          goals: profile.goals,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (error) {
        console.error('Error saving profile:', error);
      } else {
        markSaved();
      }
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setSaving(false);
    }
  };

  const saveSettings = async () => {
    if (!user) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('user_settings')
        .update({
          ...settings,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', user.id);

      if (error) {
        console.error('Error saving settings:', error);
      } else {
        markSaved();
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  };

  // Persist the theme selection to localStorage and apply immediately
  useEffect(() => {
    try {
      window.localStorage.setItem('escala:theme:v1', settings.theme);
      if (settings.theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch {
      // ignore
    }
  }, [settings.theme]);

  const toggleArea = (areaId: string) => {
    setProfile(prev => {
      if (!prev) return null;
      const current = prev.learning_areas || [];
      const next = current.includes(areaId)
        ? current.filter(id => id !== areaId)
        : [...current, areaId];
      return { ...prev, learning_areas: next };
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg p-4 sm:p-6 pb-20">
        <div className="max-w-3xl mx-auto animate-pulse space-y-4">
          <div className="h-6 w-32 rounded-lg bg-gray-800" />
          <div className="rounded-3xl border border-white/10 bg-[#13182B] p-5 space-y-3">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-800" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-52 rounded bg-gray-800" />
                <div className="h-4 w-64 rounded bg-gray-800/70" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map(i => (
                <div key={i} className="h-16 rounded-xl bg-gray-800/60" />
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className="rounded-2xl border border-white/10 bg-[#13182B] p-5 h-28" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const activeAreas = Object.values(areaProgress).filter(p => p > 0).length;
  const overall = Math.round(
    BUSINESS_AREAS.reduce((acc, area) => acc + (areaProgress[area.id] || 0), 0) / BUSINESS_AREAS.length
  );

  const setupSteps = profile
    ? [
        { label: 'Nombre y empresa', done: Boolean(profile.full_name && profile.company) },
        { label: 'Tipo de negocio y etapa', done: Boolean(profile.business_type && profile.business_stage) },
        { label: 'Qué quieres aprender', done: Boolean(profile.learning_areas?.length) },
      ]
    : [];
  const setupIncomplete = setupSteps.some(step => !step.done);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 sm:py-6 pb-24">
        <Breadcrumbs items={[{ label: 'Perfil' }]} className="mb-3" />

        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">Mi perfil</h1>
            <p className="text-[11px] text-gray-400 mt-0.5">Tu información y tu progreso en un solo lugar.</p>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex-shrink-0 px-3 py-2 text-xs font-semibold text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
          >
            ← Volver
          </button>
        </div>

        {/* Hero de identidad */}
        <div className="relative overflow-hidden rounded-3xl border border-violet-500/25 bg-gradient-to-br from-[#1B223C] via-[#13182B] to-[#0B0F19] p-4 sm:p-5">
          <div className="absolute -right-12 -top-12 w-40 h-40 bg-violet-500/15 rounded-full blur-2xl pointer-events-none" />
          <div className="relative flex items-start gap-3 sm:gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-electric-blue flex items-center justify-center text-white text-xl font-black shadow-lg flex-shrink-0">
              {(profile?.full_name?.charAt(0) || 'U').toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black truncate">
                  {profile?.full_name || 'Usuario'}
                </h2>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-[10px] font-bold text-violet-300">
                  {businessLevel?.badge || 'Explorador'}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-gray-400 truncate mt-0.5">{profile?.email}</p>
              <p className="text-[11px] sm:text-xs text-gray-300 mt-1 truncate">
                {profile?.company || 'Tu empresa'} · {profile?.industry || 'Sin sector'}
                {profile?.role ? ` · ${profile.role}` : ''}
              </p>
            </div>
          </div>

          <div className="relative mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2">
              <p className="text-[10px] text-gray-400">Nivel</p>
              <p className="text-sm font-black text-white">{xp} XP</p>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2">
              <p className="text-[10px] text-gray-400">Racha</p>
              <p className="text-sm font-black text-amber-300">{streakDays} días</p>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2">
              <p className="text-[10px] text-gray-400">Áreas</p>
              <p className="text-sm font-black text-white">{activeAreas}/{BUSINESS_AREAS.length}</p>
            </div>
          </div>

          <button
            onClick={() => navigate('/dashboard')}
            className="relative mt-3 w-full sm:w-auto sm:inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors"
          >
            <BarChart3 className="w-4 h-4 text-electric-blue" />
            Ir a mi panel
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Próximo paso */}
        <div className="mt-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
            <Radar className="w-4 h-4 text-emerald-300" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-white">
              {activeAreas === 0 ? 'Tu primera acción' : 'Sigue construyendo'}
            </p>
            <p className="text-[11px] text-emerald-100/70 mt-0.5 leading-relaxed">
              {activeAreas === 0
                ? 'Completa tu primera lección y desbloquea tu primer retorno.'
                : 'Revisa tu ruta y toma el siguiente paso concreto.'}
            </p>
          </div>
          <button
            onClick={() => navigate(activeAreas === 0 ? `/area/${BUSINESS_AREAS[0].id}` : '/dashboard')}
            className="flex-shrink-0 inline-flex items-center gap-1 text-[11px] font-bold text-white bg-white/10 hover:bg-white/20 rounded-lg px-3 py-2 transition-colors"
          >
            {activeAreas === 0 ? 'Empezar' : 'Continuar'}
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-4 grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#13182B] border border-white/10">
          {(
            [
              { id: 'profile', label: 'Mi perfil' },
              { id: 'progress', label: 'Progreso' },
              { id: 'settings', label: 'Ajustes' }
            ] as const
          ).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              className={`px-2 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'profile' && setupIncomplete && (
          <Card className="mt-4 border border-amber-500/20 bg-amber-500/10 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
                <Check className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-bold text-white">Termina tu configuración</h2>
                <p className="text-[11px] text-amber-100/70 mt-0.5 leading-relaxed">
                  Te falta información para ajustar tus recomendaciones. Completa estos pasos cuando puedas.
                </p>
              </div>
            </div>
            <ol className="mt-3 space-y-2">
              {setupSteps.map((step, idx) => (
                <li key={step.label} className="flex items-center gap-2 text-[11px]">
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black ${step.done ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-gray-300'}`}>
                    {step.done ? <Check className="w-3 h-3" /> : idx + 1}
                  </span>
                  <span className={step.done ? 'text-gray-400 line-through' : 'text-white'}>{step.label}</span>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => {
                setActiveTab('profile');
                document.getElementById('profile-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-[11px] font-bold text-white hover:bg-white/15 transition-colors"
            >
              Editar perfil
              <ArrowRight className="w-3 h-3" />
            </button>
          </Card>
        )}

        <div className="mt-4">
          {activeTab === 'profile' && (
            <div className="space-y-3">
              <Card id="profile-form" className="p-4 sm:p-5">
                <SectionTitle step="1" title="Tu identidad" hint="Así te ves dentro de la plataforma." />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Nombre completo" className="sm:col-span-1">
                    <input
                      type="text"
                      value={profile?.full_name || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, full_name: e.target.value } : null)}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Empresa">
                    <input
                      type="text"
                      value={profile?.company || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, company: e.target.value } : null)}
                      placeholder="Ej: Escala Studio"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Sector">
                    <select
                      value={profile?.industry || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, industry: e.target.value } : null)}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Seleccionar...</option>
                      <option value="retail">Retail</option>
                      <option value="servicios">Servicios</option>
                      <option value="tecnologia">Tecnología</option>
                      <option value="manufactura">Manufactura</option>
                      <option value="salud">Salud</option>
                      <option value="educacion">Educación</option>
                      <option value="consultoria">Consultoría</option>
                      <option value="otro">Otro</option>
                    </select>
                  </Field>
                  <Field label="Tu rol">
                    <input
                      type="text"
                      value={profile?.role || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, role: e.target.value } : null)}
                      placeholder="Ej: Fundador"
                      className={inputClass}
                    />
                  </Field>
                </div>
              </Card>

              <Card className="p-4 sm:p-5">
                <SectionTitle step="2" title="Tu negocio" hint="Cuanto más concreto, más ajustan los ejemplos y simuladores." />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Tipo de negocio" className="sm:col-span-2">
                    <select
                      value={profile?.business_type || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, business_type: e.target.value } : null)}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Seleccionar...</option>
                      <option value="Producto físico">Vendo productos físicos</option>
                      <option value="Servicio">Ofrezco servicios</option>
                      <option value="Producto digital">Creo cursos o productos digitales</option>
                      <option value="Tienda o comercio">Tengo una tienda o comercio</option>
                      <option value="Aún estoy explorando">Aún estoy explorando mi idea</option>
                      <option value="Otro">Otro tipo de negocio</option>
                    </select>
                  </Field>
                  <Field label="Etapa del negocio">
                    <select
                      value={profile?.business_stage || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, business_stage: e.target.value } : null)}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Seleccionar...</option>
                      <option value="Idea">Tengo una idea</option>
                      <option value="Inicio">Estoy empezando</option>
                      <option value="Ventas">Ya tengo mis primeras ventas</option>
                      <option value="Crecimiento">Estoy creciendo</option>
                    </select>
                  </Field>
                  <Field label="Empleados" hint="Puedes escribir un número o un rango.">
                    <input
                      type="text"
                      value={String(profile?.employees_count || '')}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, employees_count: e.target.value } : null)}
                      placeholder="Ej: 2 o 2-5"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Descripción breve" className="sm:col-span-2">
                    <textarea
                      value={profile?.business_description || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, business_description: e.target.value } : null)}
                      placeholder="¿Cuál es tu negocio y a quién sirve?"
                      rows={3}
                      className={`${inputClass} h-auto py-2.5 resize-none`}
                    />
                  </Field>
                  <Field label="Oferta" className="sm:col-span-2">
                    <textarea
                      value={profile?.offer || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, offer: e.target.value } : null)}
                      placeholder="¿Qué vendes o qué servicio prestas?"
                      rows={2}
                      className={`${inputClass} h-auto py-2.5 resize-none`}
                    />
                  </Field>
                  <Field label="Cliente ideal" className="sm:col-span-2">
                    <textarea
                      value={profile?.ideal_client || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, ideal_client: e.target.value } : null)}
                      placeholder="¿Quién necesita más tu oferta?"
                      rows={2}
                      className={`${inputClass} h-auto py-2.5 resize-none`}
                    />
                  </Field>
                  <Field label="Nicho">
                    <input
                      type="text"
                      value={profile?.niche || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, niche: e.target.value } : null)}
                      placeholder="Ej: repostería saludable"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Tiempo por semana">
                    <select
                      value={profile?.time_available || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, time_available: e.target.value } : null)}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Seleccionar...</option>
                      <option value="Menos de 2 horas">Menos de 2 horas</option>
                      <option value="2 a 5 horas">De 2 a 5 horas</option>
                      <option value="5 a 10 horas">De 5 a 10 horas</option>
                      <option value="Más de 10 horas">Más de 10 horas</option>
                    </select>
                  </Field>
                  <Field label="¿Qué buscas lograr?" className="sm:col-span-2">
                    <input
                      type="text"
                      value={profile?.goals || ''}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, goals: e.target.value } : null)}
                      placeholder="Ej: duplicar ventas en 6 meses"
                      className={inputClass}
                    />
                  </Field>
                </div>
              </Card>

              <Card className="p-4 sm:p-5">
                <SectionTitle step="3" title="Qué quieres aprender" hint="Selecciona las áreas que más te llaman. Puedes cambiarlas cuando quieras." />
                <div className="flex flex-wrap gap-2">
                  {BUSINESS_AREAS.map(area => {
                    const checked = profile?.learning_areas?.includes(area.id) ?? false;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => toggleArea(area.id)}
                        aria-pressed={checked}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-[11px] sm:text-xs font-semibold transition-colors ${
                          checked
                            ? 'bg-violet-500/20 border-violet-400/50 text-white'
                            : 'bg-[#0B0F19] border-white/10 text-gray-300 hover:border-white/25'
                        }`}
                      >
                        <span aria-hidden="true">{area.icon}</span>
                        {area.name}
                        {checked && <Check className="w-3.5 h-3.5 text-violet-300" />}
                      </button>
                    );
                  })}
                </div>
              </Card>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-white/10 bg-[#13182B] p-4">
                <div className="min-w-0">
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    Guarda tus cambios para que tu perfil se refleje en tu ruta y en tus recomendaciones.
                  </p>
                  {saveState === 'saved' && (
                    <p className="mt-1 text-[11px] font-bold text-emerald-400" aria-live="polite">
                      Perfil actualizado ✓
                    </p>
                  )}
                </div>
                <button
                  onClick={saveProfile}
                  disabled={saving}
                  className="flex-shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-violet-900/30 disabled:opacity-50 transition-all"
                >
                  {saving ? 'Guardando...' : 'Guardar perfil'}
                  {!saving && <Check className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="space-y-3">
              <Card className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-base font-black">Tu progreso</h2>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {activeAreas === 0
                        ? 'Todavía no hay actividad por áreas.'
                        : `${activeAreas} de ${BUSINESS_AREAS.length} áreas con actividad.`}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate('/progress')}
                    className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 text-[11px] font-bold text-white transition-colors"
                  >
                    <BarChart3 className="w-3.5 h-3.5 text-electric-blue" />
                    Radar 360°
                  </button>
                </div>

                <div className="mt-4">
                  <div className="flex items-end justify-between">
                    <p className="text-[11px] text-gray-400">Avance general</p>
                    <p className="text-2xl font-black text-white">{overall}%</p>
                  </div>
                  <div className="mt-2 h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-electric-blue via-violet to-cyan-400 transition-all duration-500"
                      style={{ width: `${overall}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[10px] text-gray-500">
                    {activeAreas === 0
                      ? 'Empieza por un pilar y tu avance aparecerá aquí.'
                      : 'Promedio de las 8 áreas, actualizado al completar lecciones.'}
                  </p>
                </div>
              </Card>

              {activeAreas === 0 ? (
                <div className="grid sm:grid-cols-2 gap-3">
                  <Card className="p-5 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3">
                      <Radar className="w-6 h-6 text-gray-400" />
                    </div>
                    <h3 className="text-sm font-bold text-white">Tu mapa todavía está en blanco</h3>
                    <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                      Completa tu primera lección y aquí verás tu avance por área.
                    </p>
                    <button
                      onClick={() => navigate('/dashboard')}
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-bold text-white transition-colors"
                    >
                      Ir a empezar
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </Card>

                  <Card className="p-4 sm:p-5">
                    <h3 className="text-sm font-bold text-white">Primeros pasos</h3>
                    <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                      No necesitas saber nada para empezar. Sigue este orden:
                    </p>
                    <ol className="mt-3 space-y-3">
                      <li className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-[10px] font-black flex items-center justify-center">1</span>
                        <div>
                          <p className="text-xs font-bold text-white">Haz tu diagnóstico</p>
                          <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">2 minutos para recibir tu ruta.</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-[10px] font-black flex items-center justify-center">2</span>
                        <div>
                          <p className="text-xs font-bold text-white">Completa una lección</p>
                          <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">Elige un pilar y haz tu primera acción.</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-[10px] font-black flex items-center justify-center">3</span>
                        <div>
                          <p className="text-xs font-bold text-white">Revisa tu Radar 360°</p>
                          <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">Verá tu avance y el siguiente paso.</p>
                        </div>
                      </li>
                    </ol>
                    <button
                      onClick={() => navigate('/?start=diagnostic')}
                      className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors"
                    >
                      Comenzar diagnóstico
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </Card>
                </div>
              ) : (
                <div className="space-y-2">
                  {BUSINESS_AREAS.map(area => {
                    const pct = areaProgress[area.id] ?? 0;
                    return (
                      <div
                        key={area.id}
                        className="rounded-2xl border border-white/10 bg-[#13182B] p-3 sm:p-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-lg flex-shrink-0">
                            {area.icon}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-white truncate">{area.name}</p>
                              <span className="text-[11px] font-black text-gray-300 flex-shrink-0">{pct}%</span>
                            </div>
                            <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-electric-blue to-violet"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                          <button
                            onClick={() => navigate(`/area/${area.id}`)}
                            className="flex-shrink-0 text-[11px] font-bold text-gray-400 hover:text-white px-2 py-1 rounded-lg hover:bg-white/5 transition-colors"
                            aria-label={`Ver ${area.name}`}
                          >
                            Ver
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-3">
              <Card className="p-4 sm:p-5">
                <SectionTitle step="1" title="Notificaciones" hint="Elige qué quieres recibir y cuándo." />
                <Toggle
                  checked={settings.notifications_enabled}
                  onChange={(value) => setSettings(prev => ({ ...prev, notifications_enabled: value }))}
                  title="Notificaciones en la app"
                  description="Avisos de racha, retos diarios y próximas lecciones."
                />
                <Toggle
                  checked={settings.email_notifications}
                  onChange={(value) => setSettings(prev => ({ ...prev, email_notifications: value }))}
                  title="Correo de resumen"
                  description="Un resumen semanal de tu progreso por correo electrónico."
                />
              </Card>

              <Card className="p-4 sm:p-5">
                <SectionTitle step="2" title="Tu ritmo" hint="Una meta realista es mejor que una meta enorme." />
                <Field label="Meta diaria de aprendizaje">
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {[15, 30, 45, 60, 90, 120].map(minutes => (
                      <button
                        key={minutes}
                        type="button"
                        onClick={() => setSettings(prev => ({ ...prev, daily_goal_minutes: minutes }))}
                        aria-pressed={settings.daily_goal_minutes === minutes}
                        className={`px-2 py-2.5 rounded-xl border text-[11px] font-bold transition-colors ${
                          settings.daily_goal_minutes === minutes
                            ? 'bg-violet-500/20 border-violet-400/50 text-white'
                            : 'bg-[#0B0F19] border-white/10 text-gray-400 hover:border-white/25'
                        }`}
                      >
                        {minutes < 60 ? `${minutes} min` : minutes === 60 ? '1 h' : minutes === 90 ? '1.5 h' : '2 h'}
                      </button>
                    ))}
                  </div>
                </Field>
              </Card>

              <Card className="p-4 sm:p-5">
                <SectionTitle step="3" title="Apariencia e idioma" />
                <Field label="Tema">
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'light', label: 'Claro', icon: '☀️' },
                      { value: 'dark', label: 'Oscuro', icon: '🌙' },
                      { value: 'auto', label: 'Automático', icon: '⚙️' }
                    ].map(option => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setSettings(prev => ({ ...prev, theme: option.value }))}
                        aria-pressed={settings.theme === option.value}
                        className={`flex flex-col items-center gap-1 px-2 py-2.5 rounded-xl border text-[11px] font-bold transition-colors ${
                          settings.theme === option.value
                            ? 'bg-violet-500/20 border-violet-400/50 text-white'
                            : 'bg-[#0B0F19] border-white/10 text-gray-400 hover:border-white/25'
                        }`}
                      >
                        <span aria-hidden="true" className="text-base">{option.icon}</span>
                        {option.label}
                      </button>
                    ))}
                  </div>
                </Field>
                <div className="mt-4">
                  <Field label="Idioma">
                    <select
                      value={settings.language}
                      onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="es">Español</option>
                      <option value="en">English</option>
                    </select>
                  </Field>
                </div>
              </Card>

              <Card className="p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-base">✉️</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white">Soporte y contacto</h3>
                    <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                      ¿Problemas, dudas o sugerencias? Escríbenos y te respondemos en menos de 24 horas.
                    </p>
                    <a
                      href="mailto:jujoalri@hotmail.com"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-electric-blue hover:text-blue-300"
                    >
                      jujoalri@hotmail.com
                    </a>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-gray-400">
                      <button type="button" onClick={() => navigate('/privacidad')} className="hover:text-white underline underline-offset-4">Privacidad</button>
                      <button type="button" onClick={() => navigate('/terminos')} className="hover:text-white underline underline-offset-4">Términos</button>
                      <button type="button" onClick={() => navigate('/reembolsos')} className="hover:text-white underline underline-offset-4">Reembolsos</button>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-white/10 bg-[#13182B] p-4">
                <div className="min-w-0">
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    Tus ajustes se guardan en tu cuenta. El tema se aplica de inmediato.
                  </p>
                  {saveState === 'saved' && (
                    <p className="mt-1 text-[11px] font-bold text-emerald-400" aria-live="polite">
                      Configuración guardada ✓
                    </p>
                  )}
                </div>
                <button
                  onClick={saveSettings}
                  disabled={saving}
                  className="flex-shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-violet-900/30 disabled:opacity-50 transition-all"
                >
                  {saving ? 'Guardando...' : 'Guardar ajustes'}
                  {!saving && <Check className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;