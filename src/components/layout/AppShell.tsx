import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Users,
  User as UserIcon,
  Gem
} from 'lucide-react';
import { BUSINESS_AREAS } from '../../types';
import { useAuth } from '../SupabaseAuthProvider';
import { useLearningStore } from '../../stores/useLearningStore';
import ProfileMenu from '../ProfileMenu';
import { LanguageToggle } from '../ui/LanguageToggle';
import StreakFlame from '../ui/StreakFlame';
import { CommandPalette } from './CommandPalette';
import { soundEffects } from '../../utils/soundEffects';

interface AppShellProps {
  children: React.ReactNode;
}

const PRIMARY_NAV = [
  { id: 'hoy', label: 'Hoy', icon: '🎯', path: '/dashboard' },
  { id: 'ruta', label: 'Mi Ruta', icon: '⚡', path: '/mi-ruta' },
  { id: 'pilares', label: 'Pilares', icon: '🏗️', path: '/modules' },
  { id: 'lab', label: 'Laboratorio', icon: '🛠️', path: '/laboratorio' },
  { id: 'progress', label: 'Progreso & Radar', icon: '📊', path: '/progress' }
];

const AREA_NAME_MAP = Object.fromEntries(BUSINESS_AREAS.map((a) => [a.id, a.name]));

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { xp, streakDays, businessLevel } = useLearningStore();

  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const breadcrumbs = useMemo(() => {
    const parts = location.pathname.split('/').filter(Boolean);
    if (parts.length === 0 || parts[0] === 'dashboard') {
      return [{ label: 'Hoy', path: '/dashboard' }];
    }
    const crumbs: { label: string; path: string }[] = [{ label: 'Inicio', path: '/dashboard' }];
    if (parts[0] === 'mi-ruta' || parts[0] === 'ruta') {
      crumbs.push({ label: 'Mi Ruta', path: `/${parts[0]}` });
    } else if (parts[0] === 'modules') {
      crumbs.push({ label: 'Pilares', path: '/modules' });
    } else if (parts[0] === 'laboratorio') {
      crumbs.push({ label: 'Laboratorio', path: '/laboratorio' });
      if (parts[1] === 'taller' && parts[2]) {
        crumbs.push({ label: `Taller · ${AREA_NAME_MAP[parts[2]] || parts[2]}`, path: location.pathname });
      } else if (parts[1] === 'simulador') {
        crumbs.push({ label: 'Simulador', path: location.pathname });
      }
    } else if (parts[0] === 'progress') {
      crumbs.push({ label: 'Progreso & Radar', path: '/progress' });
    } else if (parts[0] === 'area' && parts[1]) {
      crumbs.push({ label: 'Pilares', path: '/modules' });
      crumbs.push({ label: AREA_NAME_MAP[parts[1]] || parts[1], path: `/area/${parts[1]}` });
      if (parts[2] === 'module' && parts[3]) {
        crumbs.push({ label: 'Módulo', path: `/area/${parts[1]}/module/${parts[3]}` });
      }
    } else if (parts[0] === 'profile') {
      crumbs.push({ label: 'Perfil', path: '/profile' });
    } else if (parts[0] === 'pricing' || parts[0] === 'planes') {
      crumbs.push({ label: 'Planes', path: '/pricing' });
    } else if (parts[0] === 'certificado') {
      crumbs.push({ label: 'Certificado', path: location.pathname });
    } else if (parts[0] === 'checkout') {
      crumbs.push({ label: parts[1] === 'exito' ? 'Pago exitoso' : 'Pago cancelado', path: location.pathname });
    } else if (parts[0] === 'team') {
      crumbs.push({ label: 'Equipo', path: '/team' });
    } else if (parts[0] === 'academia-procesos') {
      crumbs.push({ label: 'Academia de Procesos', path: '/academia-procesos' });
    }
    return crumbs;
  }, [location.pathname]);

  // Título de pestaña según la ruta actual
  useEffect(() => {
    const base = 'Escala Digital';
    const p = location.pathname;
    let title = base;
    if (p.startsWith('/dashboard')) title = `Hoy · ${base}`;
    else if (p.startsWith('/mi-ruta') || p.startsWith('/ruta')) title = `Mi Ruta · ${base}`;
    else if (p.startsWith('/modules')) title = `Pilares · ${base}`;
    else if (p.startsWith('/area/')) {
      const area = p.split('/')[2];
      title = `${AREA_NAME_MAP[area] || 'Pilar'} · ${base}`;
    }
    else if (p.startsWith('/laboratorio')) title = `Laboratorio · ${base}`;
    else if (p.startsWith('/progress')) title = `Progreso · ${base}`;
    else if (p.startsWith('/pricing') || p.startsWith('/planes')) title = `Planes · ${base}`;
    else if (p.startsWith('/certificado')) title = `Certificado · ${base}`;
    else if (p.startsWith('/profile')) title = `Perfil · ${base}`;
    else if (p.startsWith('/team')) title = `Equipo · ${base}`;
    else if (p.startsWith('/academia-procesos')) title = `Academia · ${base}`;
    else if (p.startsWith('/platform-admin') || p.startsWith('/contenido-admin') || p.startsWith('/admin-feedback')) title = `Admin · ${base}`;
    document.title = title;
  }, [location.pathname]);

  const isNavActive = (path: string) => {
    if (path === '/modules') {
      return location.pathname === '/modules' || location.pathname.startsWith('/area/');
    }
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white flex">
      <CommandPalette isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col justify-between sticky top-0 h-screen border-r border-white/10 bg-[#13182B] transition-all duration-200 flex-shrink-0 z-30 ${
          collapsed ? 'w-[76px]' : 'w-[240px]'
        }`}
        aria-label="Navegación lateral"
      >
        <div>
          {/* Brand + Collapse */}
          <div className="h-14 flex items-center justify-between px-4 border-b border-white/10">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2.5 min-w-0"
            >
              <span className="text-xl flex-shrink-0">⚡</span>
              {!collapsed && (
                <span className="font-black text-base tracking-tight bg-gradient-to-r from-electric-blue to-violet bg-clip-text text-transparent truncate">
                  Escala Digital
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label={collapsed ? 'Expandir menú' : 'Colapsar menú'}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Primary Navigation */}
          <nav className="p-3 space-y-1">
            {PRIMARY_NAV.map((item) => {
              const active = isNavActive(item.path);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEffects.playTap();
                    navigate(item.path);
                  }}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#1B223C] text-white border border-white/10 shadow-sm'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="text-base flex-shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Links */}
        <div className="p-3 border-t border-white/10 space-y-1">
          <button
            type="button"
            onClick={() => navigate('/team')}
            title={collapsed ? 'Equipo' : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              location.pathname === '/team' ? 'bg-[#1B223C] text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Users className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span>Equipo</span>}
          </button>

          <button
            type="button"
            onClick={() => navigate('/pricing')}
            title={collapsed ? 'Plan / Promo' : undefined}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-colors"
          >
            <Gem className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span>Plan Pro · Promo $0</span>}
          </button>

          <button
            type="button"
            onClick={() => navigate('/profile')}
            title={collapsed ? 'Perfil' : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              location.pathname === '/profile' ? 'bg-[#1B223C] text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <UserIcon className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span>Perfil y Ajustes</span>}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Unified Topbar (56px) */}
        <header className="sticky top-0 z-30 h-14 border-b border-white/10 bg-[#0B0F19]/85 backdrop-blur-xl px-3 sm:px-6 flex items-center justify-between gap-3">
          {/* Left: Mobile logo OR Desktop Breadcrumbs */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex lg:hidden items-center gap-2 min-w-0"
            >
              <span className="text-lg">⚡</span>
              <span className="font-black text-sm bg-gradient-to-r from-electric-blue to-violet bg-clip-text text-transparent truncate">
                Escala Digital
              </span>
            </button>

            <nav aria-label="Breadcrumb" className="hidden lg:flex items-center gap-1.5 text-xs text-gray-400 truncate">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.path + idx}>
                  {idx > 0 && <span className="text-gray-600">/</span>}
                  <button
                    type="button"
                    onClick={() => navigate(crumb.path)}
                    className={`truncate hover:text-white transition-colors ${
                      idx === breadcrumbs.length - 1 ? 'text-white font-bold' : ''
                    }`}
                  >
                    {crumb.label}
                  </button>
                </React.Fragment>
              ))}
            </nav>
          </div>

          {/* Right: Search Ctrl+K + Streak + XP + Profile */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#13182B] border border-white/10 text-xs text-gray-400 hover:text-white hover:border-white/20 transition-colors"
              aria-label="Buscar en la plataforma"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Buscar...</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#0B0F19] rounded border border-white/10 text-gray-400">
                Ctrl K
              </kbd>
            </button>

            {/* Streak pill */}
            <div className="flex items-center bg-[#13182B] px-2.5 py-1 rounded-full border border-white/10">
              <StreakFlame days={streakDays} showCount={false} className="scale-90" />
              <span className="text-xs font-bold text-amber-400 ml-1">{streakDays}</span>
            </div>

            {/* XP pill (hidden on smallest phones to keep mobile header ultra clean) */}
            <div className="hidden sm:flex items-center gap-1.5 bg-[#1B223C] px-3 py-1 rounded-full border border-white/10">
              <span className="text-xs">{businessLevel.badge}</span>
              <span className="text-xs font-black text-white">{xp} XP</span>
            </div>

            <div className="hidden md:block">
              <LanguageToggle />
            </div>

            <ProfileMenu user={user} onSignOut={signOut} />
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 min-w-0 pb-20 lg:pb-8">{children}</div>
      </div>
    </div>
  );
};

export default AppShell;
