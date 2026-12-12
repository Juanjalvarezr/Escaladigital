/**
 * Panel admin/desarrollador de la demo local (Fase D).
 * Todo en localStorage: sin Supabase, sin dominio y sin rebuild.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { useLearningStore } from '../stores/useLearningStore';
import {
  createEmptyTopic,
  exportTopicsJSON,
  importTopicsJSON,
  listCustomTopics,
  removeCustomTopic,
  saveCustomTopic,
  CustomWeeklyTopic
} from '../services/weeklyTopicAdmin';
import { getEmbeddedTopicsSync, EMBEDDED_AREA_IDS } from '../services/contentRepository';
import { getExposureReport, getMessageVariant, rotateSeed } from '../services/messageVariant';
import { WeeklyTopic } from '../types/content';

const ContentAdminPage: React.FC = () => {
  const [draft, setDraft] = useState<Omit<CustomWeeklyTopic, 'updatedAt'>>(() => createEmptyTopic());
  const [topics, setTopics] = useState<CustomWeeklyTopic[]>([]);
  const [importText, setImportText] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [seedVersion, setSeedVersion] = useState(0);

  const { weeklyTopicViews, omittedTopics } = useLearningStore();

  useEffect(() => {
    setTopics(listCustomTopics());
  }, []);

  const allTopics: WeeklyTopic[] = useMemo(
    () => [...getEmbeddedTopicsSync(), ...topics],
    [topics]
  );

  const variants = useMemo(() => {
    // seedVersion fuerza el recálculo tras rotar la semilla A/B.
    void seedVersion;
    return EMBEDDED_AREA_IDS.map(area => getMessageVariant(area));
  }, [seedVersion]);

  const exposures = getExposureReport();

  const adoption = (topicId: string) => {
    const view = weeklyTopicViews[topicId];
    return {
      seen: Boolean(view),
      completed: Boolean(view?.completedAt),
      omitted: Boolean(omittedTopics[topicId])
    };
  };

  const handleSave = () => {
    if (!draft.title.trim() || !draft.exercise.prompt.trim()) {
      setMessage('Título y ejercicio son obligatorios.');
      return;
    }
    const next = saveCustomTopic({ ...draft, title: draft.title.trim() });
    setTopics(next);
    setDraft(createEmptyTopic());
    setMessage('Tema guardado y publicado. Recarga la página para verlo en el recorrido.');
  };

  const handleExport = () => {
    const blob = new Blob([exportTopicsJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'escala-weekly-topics.json';
    anchor.click();
    URL.revokeObjectURL(url);
    setMessage('JSON exportado. Listo para migrar a Supabase.');
  };

  const handleImport = () => {
    try {
      const next = importTopicsJSON(importText);
      setTopics(next);
      setImportText('');
      setMessage(`${next.length} tema(s) importados.`);
    } catch {
      setMessage('JSON inválido. No se importó nada.');
    }
  };

  const field = 'w-full rounded-xl bg-dark-bg border border-gray-700 px-3 py-2 text-sm text-white outline-none focus:border-electric-blue';

  return (
    <div className="min-h-screen bg-dark-bg text-white pb-24 pt-6 px-4 max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-2xl font-black">Contenido · Panel demo</h1>
        <p className="text-sm text-gray-400">
          Publica temas semanales sin rebuild. Persistencia local, exportable a Supabase.
        </p>
      </header>

      {message && (
        <div className="mb-4 rounded-xl border border-emerald-400/40 bg-emerald-400/10 p-3 text-xs text-emerald-200">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Editor */}
        <section className="rounded-2xl border border-gray-800 bg-dark-secondary p-5 space-y-3">
          <h2 className="text-base font-bold">Nuevo tema semanal</h2>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs text-gray-400">
              Área
              <select
                className={field}
                value={draft.areaId}
                onChange={e => setDraft({ ...draft, areaId: e.target.value })}
              >
                {EMBEDDED_AREA_IDS.map(area => <option key={area} value={area}>{area}</option>)}
              </select>
            </label>
            <label className="text-xs text-gray-400">
              Semana
              <input
                type="number"
                min={1}
                className={field}
                value={draft.week}
                onChange={e => setDraft({ ...draft, week: Number(e.target.value) || 1 })}
              />
            </label>
          </div>
          <input
            className={field}
            placeholder="Título del tema"
            value={draft.title}
            onChange={e => setDraft({ ...draft, title: e.target.value })}
          />
          <input
            className={field}
            placeholder="Resumen"
            value={draft.summary}
            onChange={e => setDraft({ ...draft, summary: e.target.value })}
          />
          <textarea
            className={field}
            rows={3}
            placeholder="Concepto"
            value={draft.concept}
            onChange={e => setDraft({ ...draft, concept: e.target.value })}
          />
          <input
            className={field}
            placeholder="Ejercicio aplicado (usa {empresa}, {sector}, {reto})"
            value={draft.exercise.prompt}
            onChange={e => setDraft({ ...draft, exercise: { ...draft.exercise, prompt: e.target.value } })}
          />
          <div className="grid grid-cols-3 gap-3">
            <input
              className={field}
              placeholder="Métrica"
              value={draft.exercise.metric || ''}
              onChange={e => setDraft({ ...draft, exercise: { ...draft.exercise, metric: e.target.value } })}
            />
            <input
              className={field}
              placeholder="Unidad"
              value={draft.exercise.unit || ''}
              onChange={e => setDraft({ ...draft, exercise: { ...draft.exercise, unit: e.target.value } })}
            />
            <input
              type="number"
              className={field}
              placeholder="Meta"
              value={draft.exercise.target ?? ''}
              onChange={e => setDraft({
                ...draft,
                exercise: { ...draft.exercise, target: e.target.value ? Number(e.target.value) : undefined }
              })}
            />
          </div>
          <label className="flex items-center gap-2 text-xs text-gray-300">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={e => setDraft({ ...draft, published: e.target.checked })}
            />
            Publicado (aparece al recargar)
          </label>
          <button
            onClick={handleSave}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-electric-blue to-violet text-sm font-bold"
          >
            Guardar tema
          </button>
        </section>

        {/* Publicados + adopción */}
        <section className="rounded-2xl border border-gray-800 bg-dark-secondary p-5 space-y-3">
          <h2 className="text-base font-bold">Temas y adopción</h2>
          {allTopics.map(topic => {
            const stats = adoption(topic.id);
            return (
              <div key={topic.id} className="rounded-xl border border-gray-700 bg-dark-bg p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-bold truncate">{topic.title}</div>
                    <div className="text-[10px] text-gray-500">
                      {topic.areaId} · semana {topic.week} · {topic.source}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {topics.some(item => item.id === topic.id) && (
                      <>
                        <button
                          onClick={() => setDraft({ ...topic, published: (topic as CustomWeeklyTopic).published })}
                          className="text-[10px] px-2 py-1 rounded-lg border border-gray-600"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => setTopics(removeCustomTopic(topic.id))}
                          className="text-[10px] px-2 py-1 rounded-lg border border-red-500/50 text-red-300"
                        >
                          Borrar
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex gap-3 mt-2 text-[10px]">
                  <span className={stats.seen ? 'text-electric-blue' : 'text-gray-600'}>Visto</span>
                  <span className={stats.completed ? 'text-emerald-400' : 'text-gray-600'}>Completado</span>
                  <span className={stats.omitted ? 'text-amber-400' : 'text-gray-600'}>Omitido</span>
                </div>
              </div>
            );
          })}
        </section>
      </div>

      {/* Export / Import */}
      <section className="mt-4 rounded-2xl border border-gray-800 bg-dark-secondary p-5 space-y-3">
        <h2 className="text-base font-bold">Migración JSON</h2>
        <div className="flex gap-2">
          <button onClick={handleExport} className="px-4 py-2 rounded-xl border border-gray-600 text-xs font-bold">
            Exportar JSON
          </button>
          <button onClick={handleImport} className="px-4 py-2 rounded-xl border border-emerald-500/50 text-emerald-300 text-xs font-bold">
            Importar
          </button>
        </div>
        <textarea
          className={field}
          rows={4}
          placeholder='[{"id":"...","areaId":"sales","week":9,"title":"..."}]'
          value={importText}
          onChange={e => setImportText(e.target.value)}
        />
      </section>

      {/* A/B */}
      <section className="mt-4 rounded-2xl border border-gray-800 bg-dark-secondary p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-bold">Mensajes por área (A/B)</h2>
          <button
            onClick={() => { rotateSeed(); setSeedVersion(v => v + 1); }}
            className="px-3 py-1.5 rounded-xl border border-violet/50 text-violet text-xs font-bold"
          >
            Rotar variante
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {variants.map(item => (
            <div key={item.areaId} className="rounded-xl border border-gray-700 p-3">
              <div className="text-[10px] font-bold text-gray-400">{item.areaId} · variante {item.variant}</div>
              <div className="text-xs text-gray-200 mt-1">{item.message}</div>
              <div className="text-[10px] text-gray-500 mt-1">Exposiciones: {exposures[`${item.areaId}:${item.variant}`] || 0}</div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default ContentAdminPage;
