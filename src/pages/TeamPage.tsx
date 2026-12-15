import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../components/SupabaseAuthProvider';
import { supabase } from '../supabase';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { useToast } from '../components/ToastNotification';
import { BUSINESS_AREAS, MODULE_CATALOG } from '../types';

type TeamMember = {
  user_id: string;
  display_name: string | null;
  email: string | null;
  role: 'owner' | 'admin' | 'member';
  areas: string[];
  joined_at: string;
};

type Invitation = {
  invitation_id: string;
  email: string;
  role: 'admin' | 'member';
  status: 'pending' | 'accepted' | 'revoked';
  expires_at: string;
};

type TeamMetrics = {
  member_count: number;
  active_members: number;
  pending_invitations: number;
  completed_events: number;
  completed_actions: number;
};

type MemberProgress = {
  user_id: string;
  display_name: string | null;
  email: string | null;
  role: string;
  areas: string[];
  modules_started: number;
  modules_completed: number;
  lessons_completed: number;
  quizzes_passed: number;
  avg_completion: number;
  events_30d: number;
  has_diagnostic: boolean;
  last_activity_at: string | null;
};

type LeaderboardEntry = {
  user_id: string;
  display_name: string | null;
  email: string | null;
  weekly_xp: number;
  lessons_week: number;
  quizzes_week: number;
  last_activity_at: string | null;
};

const TOTAL_MODULES = Object.values(MODULE_CATALOG).flat().length;

const timeAgo = (iso: string | null): string => {
  if (!iso) return 'Sin actividad';
  const diffMs = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diffMs / 3600000);
  if (hours < 1) return 'Activo ahora';
  if (hours < 24) return `Hace ${hours}h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Ayer';
  if (days < 30) return `Hace ${days} días`;
  return `Hace ${Math.floor(days / 30)} meses`;
};

const memberStatus = (lastActivity: string | null): { label: string; className: string } => {
  if (!lastActivity) return { label: 'Sin empezar', className: 'bg-gray-700 text-gray-300' };
  const days = (Date.now() - new Date(lastActivity).getTime()) / 86400000;
  if (days <= 7) return { label: 'Activo', className: 'bg-emerald-500/20 text-emerald-300' };
  if (days <= 30) return { label: 'Inactivo', className: 'bg-amber-500/20 text-amber-300' };
  return { label: 'Ausente', className: 'bg-red-500/20 text-red-300' };
};

const TeamPage: React.FC = () => {
  const { user } = useAuth();
  const { success: toastSuccess, error: toastError } = useToast();
  const companyId = user?.user_metadata?.defaultCompanyId || user?.user_metadata?.default_company_id;
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [metrics, setMetrics] = useState<TeamMetrics | null>(null);
  const [memberProgress, setMemberProgress] = useState<MemberProgress[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'admin' | 'member'>('member');
  const [inviteLink, setInviteLink] = useState<string | null>(null);
  const [inviteEmail, setInviteEmail] = useState<string | null>(null);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const currentMember = useMemo(() => members.find(member => member.user_id === user?.id), [members, user?.id]);
  const canInvite = currentMember?.role === 'owner' || currentMember?.role === 'admin';

  const loadMembers = async () => {
    if (!companyId) {
      setLoading(false);
      return;
    }
    const { data, error: membersError } = await supabase.rpc('list_company_members', { p_company_id: companyId });
    if (membersError) {
      setError('No pudimos cargar el equipo. Verifica que la migración de invitaciones esté aplicada.');
    } else {
      setMembers((data || []) as TeamMember[]);
      const [{ data: invitationData }, { data: metricData }, { data: progressData }, { data: leaderboardData }] = await Promise.all([
        supabase.rpc('list_company_invitations', { p_company_id: companyId }),
        supabase.rpc('get_company_team_metrics', { p_company_id: companyId }),
        supabase.rpc('get_company_member_progress', { p_company_id: companyId }),
        supabase.rpc('get_company_weekly_leaderboard', { p_company_id: companyId })
      ]);
      setInvitations((invitationData || []) as Invitation[]);
      setMetrics((metricData?.[0] || null) as TeamMetrics | null);
      setMemberProgress((progressData || []) as MemberProgress[]);
      setLeaderboard((leaderboardData || []) as LeaderboardEntry[]);
    }
    setLoading(false);
  };

  const manageMember = async (member: TeamMember, action: 'remove' | 'admin' | 'member') => {
    if (!companyId) return;
    setError(null);
    const result = action === 'remove'
      ? await supabase.rpc('remove_company_member', { p_company_id: companyId, p_user_id: member.user_id })
      : await supabase.rpc('update_company_member_role', { p_company_id: companyId, p_user_id: member.user_id, p_role: action });
    if (result.error) {
      setError(result.error.message);
      toastError('No se pudo actualizar', result.error.message);
      return;
    }
    const msg = action === 'remove' ? 'Miembro retirado.' : 'Rol actualizado.';
    setStatus(msg);
    toastSuccess(action === 'remove' ? 'Miembro retirado' : 'Rol actualizado', member.display_name || member.email || undefined);
    await loadMembers();
  };

  const revokeInvitation = async (invitationId: string) => {
    const { error: revokeError } = await supabase.rpc('revoke_company_invitation', { p_invitation_id: invitationId });
    if (revokeError) {
      setError(revokeError.message);
      toastError('No se pudo revocar', revokeError.message);
      return;
    }
    setStatus('Invitación revocada.');
    toastSuccess('Invitación revocada');
    await loadMembers();
  };

  useEffect(() => {
    void loadMembers();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [companyId]);

  const createInvitation = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setStatus(null);
    setInviteLink(null);
    if (!companyId || !email.trim()) return;
    const { data, error: invitationError } = await supabase.rpc('create_company_invitation', {
      p_company_id: companyId,
      p_email: email.trim().toLowerCase(),
      p_role: role,
      p_areas: []
    });
    if (invitationError) {
      setError(invitationError.message);
      return;
    }
    const token = data?.[0]?.invitation_token;
    if (!token) {
      setError('No se generó un enlace de invitación.');
      return;
    }
    const link = `${window.location.origin}/auth?invite=${token}&next=%2Fdashboard`;
    setInviteLink(link);
    setInviteEmail(email.trim().toLowerCase());
    setStatus('Invitación creada. Comparte este enlace con la persona y dile que use el mismo correo.');
    toastSuccess('Invitación creada', email.trim().toLowerCase());
    setEmail('');
  };

  const sendInviteEmail = async () => {
    if (!inviteLink || !inviteEmail || sendingEmail) return;
    setSendingEmail(true);
    setError(null);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) throw new Error('Sesión no disponible');
      const res = await fetch('/api/invite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          email: inviteEmail,
          link: inviteLink,
          inviterName: user?.user_metadata?.display_name || user?.email || 'Un compañero',
          companyName: user?.user_metadata?.company || undefined
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'No se pudo enviar el correo');
      setStatus(`📧 Invitación enviada a ${inviteEmail}.`);
      toastSuccess('Invitación enviada', inviteEmail);
    } catch (err: any) {
      setError(err?.message === 'Email service not configured'
        ? 'El servicio de correo no está configurado todavía. Comparte el enlace manualmente.'
        : (err?.message || 'No se pudo enviar el correo. Comparte el enlace manualmente.'));
    } finally {
      setSendingEmail(false);
    }
  };

  const copyInvite = async () => {
    if (!inviteLink) return;
    await navigator.clipboard.writeText(inviteLink);
    setStatus('Enlace copiado.');
    toastSuccess('Enlace copiado');
  };

  return (
    <main className="min-h-screen bg-dark-bg text-white p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        <Breadcrumbs items={[{ label: 'Equipo' }]} className="mb-2" />
        <h1 className="text-3xl font-bold">Equipo y accesos</h1>
        <p className="mt-2 text-gray-300">Cada persona tiene su cuenta y progreso propio. La empresa conserva la visión general.</p>

        {!companyId && <p role="alert" className="mt-6 rounded-lg bg-amber-500/10 p-4 text-amber-200">Aún no hay una empresa asociada a esta cuenta.</p>}
        {error && <p role="alert" className="mt-6 rounded-lg bg-red-500/10 p-4 text-red-200">{error}</p>}
        {status && <p role="status" className="mt-6 rounded-lg bg-emerald-500/10 p-4 text-emerald-200">{status}</p>}

        {metrics && (
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
            {[
              ['Personas', metrics.member_count],
              ['Activas (30d)', metrics.active_members],
              ['Invitaciones', metrics.pending_invitations],
              ['Aprendizajes', metrics.completed_events],
              ['Acciones', metrics.completed_actions]
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-gray-700 bg-dark-secondary p-4">
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-xs text-gray-400">{label}</p>
              </div>
            ))}
          </div>
        )}

        {canInvite && memberProgress.length > 0 && (
          <section className="mt-6 rounded-xl border border-gray-700 bg-dark-secondary p-5">
            <h2 className="text-xl font-semibold">Capacitación del equipo</h2>
            <p className="mt-1 text-sm text-gray-400">Progreso real de cada persona: módulos completados, lecciones, quizzes y última actividad.</p>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {memberProgress.map(member => {
                const status = memberStatus(member.last_activity_at);
                const pct = Math.min(100, Math.round((member.modules_completed / TOTAL_MODULES) * 100));
                return (
                  <li key={member.user_id} className="rounded-lg border border-gray-700 bg-dark-bg p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-medium truncate">{member.display_name || 'Sin nombre'}</p>
                        <p className="text-xs text-gray-400 truncate">{member.email}</p>
                      </div>
                      <span className={`flex-shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${status.className}`}>{status.label}</span>
                    </div>

                    {member.areas.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {member.areas.map(areaId => {
                          const area = BUSINESS_AREAS.find(a => a.id === areaId);
                          return area ? (
                            <span key={areaId} className="rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ backgroundColor: `${area.color}22`, color: area.color }}>
                              {area.icon} {area.name}
                            </span>
                          ) : null;
                        })}
                      </div>
                    )}

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>{member.modules_completed}/{TOTAL_MODULES} módulos</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full rounded-full bg-gray-700">
                        <div className="h-1.5 rounded-full bg-electric-blue transition-all" style={{ width: `${pct}%` }} />
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-400">
                      <span>{member.lessons_completed} lecciones</span>
                      <span>{member.quizzes_passed} quizzes ✓</span>
                      <span>{member.events_30d} eventos (30d)</span>
                      {!member.has_diagnostic && <span className="text-amber-300">Sin diagnóstico</span>}
                      <span className="ml-auto">{timeAgo(member.last_activity_at)}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {canInvite && leaderboard.length > 0 && (
          <section className="mt-6 rounded-xl border border-gray-700 bg-dark-secondary p-5">
            <h2 className="text-xl font-semibold">Liga semanal 🏆</h2>
            <p className="mt-1 text-sm text-gray-400">XP de los últimos 7 días por persona — lecciones, quizzes y acciones reales.</p>
            <ol className="mt-4 space-y-2">
              {leaderboard.map((entry, idx) => {
                const rank = idx + 1;
                const isMe = entry.user_id === user?.id;
                const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : null;
                return (
                  <li
                    key={entry.user_id}
                    className={`flex items-center gap-3 rounded-lg border px-4 py-3 ${
                      isMe ? 'border-electric-blue/50 bg-electric-blue/10' : 'border-gray-700 bg-dark-bg'
                    }`}
                  >
                    <span className={`w-7 text-center text-sm font-black ${rank <= 3 ? '' : 'text-gray-500'}`}>
                      {medal || `#${rank}`}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-white">
                        {entry.display_name || 'Sin nombre'}
                        {isMe && <span className="ml-2 text-[10px] font-bold text-electric-blue">(tú)</span>}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {entry.lessons_week} lecciones · {entry.quizzes_week} quizzes · {timeAgo(entry.last_activity_at)}
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-500/15 px-3 py-1 text-sm font-black text-amber-300">
                      {entry.weekly_xp} XP
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {canInvite && (
          <form onSubmit={createInvitation} className="mt-6 rounded-xl border border-gray-700 bg-dark-secondary p-5">
            <h2 className="text-xl font-semibold">Invitar a una persona</h2>
            <p className="mt-1 text-sm text-gray-400">En V1 se genera un enlace seguro. No compartas el enlace públicamente.</p>
            <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_auto]">
              <input aria-label="Correo del invitado" type="email" required value={email} onChange={event => setEmail(event.target.value)} placeholder="empleado@empresa.com" className="rounded-lg border border-gray-600 bg-dark-bg px-3 py-2" />
              <select aria-label="Rol" value={role} onChange={event => setRole(event.target.value as 'admin' | 'member')} className="rounded-lg border border-gray-600 bg-dark-bg px-3 py-2">
                <option value="member">Empleado</option>
                <option value="admin">Administrador</option>
              </select>
              <button className="rounded-lg bg-violet-600 px-4 py-2 font-semibold">Generar invitación</button>
            </div>
            {inviteLink && (
              <div className="mt-4 flex gap-2">
                <input aria-label="Enlace de invitación" readOnly value={inviteLink} className="min-w-0 flex-1 rounded-lg border border-gray-600 bg-dark-bg px-3 py-2 text-sm" />
                <button type="button" onClick={copyInvite} className="rounded-lg border border-gray-500 px-3 py-2">Copiar</button>
                <button
                  type="button"
                  onClick={() => void sendInviteEmail()}
                  disabled={sendingEmail}
                  className="rounded-lg bg-cyan-600 px-3 py-2 font-semibold disabled:opacity-50"
                >
                  {sendingEmail ? 'Enviando…' : 'Enviar por correo'}
                </button>
              </div>
            )}
          </form>
        )}

        <section className="mt-6 rounded-xl border border-gray-700 bg-dark-secondary p-5">
          <h2 className="text-xl font-semibold">Personas con acceso</h2>
          {loading ? <p className="mt-4 text-gray-400">Cargando equipo...</p> : members.length === 0 ? <p className="mt-4 text-gray-400">Todavía no hay miembros asociados.</p> : (
            <ul className="mt-4 divide-y divide-gray-700">
              {members.map(member => (
                <li key={member.user_id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <div className="min-w-0"><p className="font-medium truncate">{member.display_name || 'Sin nombre'}</p><p className="text-sm text-gray-400 truncate">{member.email}</p></div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="rounded-full bg-gray-700 px-3 py-1 text-xs">{member.role === 'owner' ? 'Propietario' : member.role === 'admin' ? 'Administrador' : 'Empleado'}</span>
                    {member.role !== 'owner' && currentMember?.role === 'owner' && (
                      <>
                        <select aria-label={`Rol de ${member.email}`} value={member.role} onChange={event => void manageMember(member, event.target.value as 'admin' | 'member')} className="rounded border border-gray-600 bg-dark-bg px-2 py-1 text-xs">
                          <option value="member">Empleado</option>
                          <option value="admin">Administrador</option>
                        </select>
                        <button type="button" onClick={() => void manageMember(member, 'remove')} className="text-xs text-red-300 hover:text-red-200">Retirar</button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {canInvite && invitations.length > 0 && (
          <section className="mt-6 rounded-xl border border-gray-700 bg-dark-secondary p-5">
            <h2 className="text-xl font-semibold">Invitaciones</h2>
            <ul className="mt-4 divide-y divide-gray-700">
              {invitations.map(invitation => (
                <li key={invitation.invitation_id} className="flex flex-col gap-1 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="break-all">{invitation.email} · {invitation.role === 'admin' ? 'Administrador' : 'Empleado'}</span>
                  {invitation.status === 'pending' && <button type="button" onClick={() => void revokeInvitation(invitation.invitation_id)} className="text-red-300">Revocar</button>}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
};

export default TeamPage;
