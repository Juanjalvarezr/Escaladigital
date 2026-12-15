import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLearningStore } from '../stores/useLearningStore';
import Breadcrumbs from '../components/ui/Breadcrumbs';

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
    window.setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white px-4 pt-8 pb-32">
      <div className="max-w-2xl mx-auto">
        <Breadcrumbs items={[{ label: 'Perfil' }]} className="mb-3" />
        <p className="text-xs font-bold uppercase tracking-widest text-violet mb-2">Perfil local · modo demo</p>
        <h1 className="text-3xl font-bold mb-2">Tu negocio, sin cuenta</h1>
        <p className="text-gray-400 mb-6">
          Esta información se guarda en este dispositivo y se usa para adaptar ejemplos, simuladores y retos.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="rounded-2xl border border-gray-800 bg-dark-secondary p-4">
            <p className="text-xs text-gray-400">Experiencia</p>
            <p className="text-2xl font-bold text-electric-blue">{xp} XP</p>
          </div>
          <div className="rounded-2xl border border-gray-800 bg-dark-secondary p-4">
            <p className="text-xs text-gray-400">Racha</p>
            <p className="text-2xl font-bold text-violet">{streakDays} días</p>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-gray-800 bg-dark-secondary p-5 mb-6">
          <label className="block">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nombre del negocio</span>
            <input
              value={name}
              onChange={(e) => { setName(e.target.value); setSaved(false); }}
              placeholder="Ej: Escala Studio"
              className="mt-1 w-full rounded-xl bg-dark-bg border border-gray-700 px-4 py-3 text-sm focus:border-violet outline-none"
            />
          </label>
          <label className="block">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Sector</span>
            <input
              value={industry}
              onChange={(e) => { setIndustry(e.target.value); setSaved(false); }}
              placeholder="Ej: Servicios profesionales"
              className="mt-1 w-full rounded-xl bg-dark-bg border border-gray-700 px-4 py-3 text-sm focus:border-violet outline-none"
            />
          </label>
          <label className="block">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Reto principal</span>
            <textarea
              value={challenge}
              onChange={(e) => { setChallenge(e.target.value); setSaved(false); }}
              placeholder="Ej: quiero más clientes recurrentes"
              rows={3}
              className="mt-1 w-full rounded-xl bg-dark-bg border border-gray-700 px-4 py-3 text-sm focus:border-violet outline-none"
            />
          </label>
          <button
            onClick={handleSave}
            className="w-full rounded-xl bg-violet-600 hover:bg-violet-500 py-3 text-sm font-bold"
          >
            {saved ? 'Guardado en este dispositivo' : 'Guardar cambios'}
          </button>
        </div>

        <div className="rounded-2xl border border-violet/30 bg-violet/10 p-5 mb-6">
          <p className="font-bold mb-1">¿Quieres continuar en otro dispositivo?</p>
          <p className="text-sm text-gray-300 mb-4">
            Crea cuenta o ingresa para sincronizar tu diagnóstico, lecciones y resultados.
          </p>
          <button
            onClick={() => navigate('/auth?next=%2Fdashboard')}
            className="rounded-xl bg-white text-dark-bg px-5 py-3 text-sm font-bold"
          >
            Crear cuenta o ingresar
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
          <button onClick={() => navigate('/mi-ruta')} className="hover:text-white">
            ← Volver a mi ruta
          </button>
          <span>·</span>
          <a href="mailto:jujoalri@hotmail.com" className="hover:text-white underline">
            Soporte
          </a>
        </div>
      </div>
    </div>
  );
};

export default GuestProfilePage;
