import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLearningStore } from '../stores/useLearningStore';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { ArrowRight, Check, Smartphone, Store } from 'lucide-react';

const GuestProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { businessName, sector, mainChallenge, setBusinessProfile, xp, streakDays } = useLearningStore();
  const [name, setName] = useState(businessName || '');
  const [industry, setIndustry] = useState(sector || '');
  const [challenge, setChallenge] = useState(mainChallenge || '');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setBusinessProfile(name.trim(), industry.trim(), challenge.trim());
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white px-4 pt-5 pb-32">
      <div className="max-w-2xl mx-auto">
        <Breadcrumbs items={[{ label: 'Perfil' }]} className="mb-3" />

        <div className="rounded-3xl border border-violet-500/25 bg-gradient-to-br from-[#1B223C] via-[#13182B] to-[#0B0F19] p-5">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-electric-blue flex items-center justify-center text-white text-lg font-black shadow-lg flex-shrink-0">
              {(name.trim().charAt(0) || 'U').toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-violet-300">Perfil local · modo demo</p>
              <h1 className="text-xl sm:text-2xl font-black mt-1 leading-tight">Tu negocio, sin cuenta</h1>
              <p className="text-[11px] sm:text-xs text-gray-400 mt-1 leading-relaxed">
                Esta información se guarda en este dispositivo y se usa para adaptar ejemplos, simuladores y retos.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2">
              <p className="text-[10px] text-gray-400">Experiencia</p>
              <p className="text-sm font-black text-white">{xp} XP</p>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2">
              <p className="text-[10px] text-gray-400">Racha</p>
              <p className="text-sm font-black text-amber-300">{streakDays} días</p>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-[#13182B] p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-6 h-6 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-[11px] font-black flex items-center justify-center">1</span>
            <h2 className="text-sm font-bold">Tu información básica</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Nombre del negocio
              </label>
              <input
                value={name}
                onChange={(e) => { setName(e.target.value); setSaved(false); }}
                placeholder="Ej: Escala Studio"
                className="w-full h-11 px-3 bg-[#0B0F19] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Sector
              </label>
              <input
                value={industry}
                onChange={(e) => { setIndustry(e.target.value); setSaved(false); }}
                placeholder="Ej: Servicios profesionales"
                className="w-full h-11 px-3 bg-[#0B0F19] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Reto principal
              </label>
              <textarea
                value={challenge}
                onChange={(e) => { setChallenge(e.target.value); setSaved(false); }}
                placeholder="Ej: quiero más clientes recurrentes"
                rows={3}
                className="w-full px-3 py-2.5 bg-[#0B0F19] border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition resize-none"
              />
            </div>

            <button
              onClick={handleSave}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-violet-900/30 transition-all"
            >
              {saved ? <><Check className="w-4 h-4" /> Guardado en este dispositivo</> : 'Guardar cambios'}
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
              <Smartphone className="w-4 h-4 text-emerald-300" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white">¿Quieres continuar en otro dispositivo?</p>
              <p className="text-[11px] text-emerald-100/70 mt-1 leading-relaxed">
                Crea cuenta o inicia sesión para sincronizar tu diagnóstico, lecciones y resultados.
              </p>
              <button
                onClick={() => navigate('/auth?next=%2Fdashboard')}
                className="mt-3 inline-flex items-center gap-2 rounded-xl bg-white text-dark-bg px-4 py-2.5 text-xs font-bold transition-opacity hover:opacity-90"
              >
                <Store className="w-3.5 h-3.5" />
                Crear cuenta o ingresar
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2 sm:gap-4 text-[11px] text-gray-500">
          <button onClick={() => navigate('/mi-ruta')} className="hover:text-white transition-colors">
            ← Volver a mi ruta
          </button>
          <span className="hidden sm:inline text-gray-700">·</span>
          <a href="mailto:jujoalri@hotmail.com" className="hover:text-white underline underline-offset-4">
            Soporte
          </a>
        </div>
      </div>
    </div>
  );
};

export default GuestProfilePage;