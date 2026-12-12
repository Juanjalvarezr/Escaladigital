/** Verificación Fase B: fallback local, remoto y caché con TTL. */

jest.mock('../supabase', () => {
  const chain: any = {};
  chain.select = jest.fn(() => chain);
  chain.eq = jest.fn(() => chain);
  chain.order = jest.fn(() => chain);
  chain.limit = jest.fn(async () => ({ data: [], error: null }));
  return {
    isSupabaseConfigured: true,
    supabase: { from: jest.fn(() => chain) },
    __chain: chain
  };
});

import { clearContentCache, getContentCacheStatus, loadWeeklyTopics, setContentTtl } from './contentRepository';
import { createEmptyTopic, saveCustomTopic } from './weeklyTopicAdmin';

const mocked = require('../supabase') as any;
const chain = mocked.__chain;

const remoteRow = {
  id: 'remote-1',
  area_id: 'sales',
  week: 1,
  title: 'Tema remoto',
  summary: 'Resumen',
  concept: 'Concepto',
  key_points: ['Punto 1'],
  exercise_prompt: 'Aplica esto a tu negocio',
  version: 3,
  updated_at: '2026-01-01T00:00:00.000Z'
};

beforeEach(() => {
  window.localStorage.clear();
  clearContentCache();
  setContentTtl(12 * 60 * 60 * 1000);
  // react-scripts aplica resetMocks: las implementaciones se reconstruyen aquí.
  mocked.supabase.from.mockImplementation(() => chain);
  chain.select.mockImplementation(() => chain);
  chain.eq.mockImplementation(() => chain);
  chain.order.mockImplementation(() => chain);
  chain.limit.mockResolvedValue({ data: [], error: null });
});

describe('contentRepository', () => {
  it('mantiene los 8 pilares cuando Supabase falla', async () => {
    chain.limit.mockImplementation(() => Promise.reject(new Error('red caída')));

    const result = await loadWeeklyTopics();

    expect(result.topics).toHaveLength(8);
    expect(result.source).toBe('local');
    expect(result.stale).toBe(true);
    expect(new Set(result.topics.map(t => t.areaId)).size).toBe(8);
  });

  it('usa el contenido remoto y lo deja en caché', async () => {
    chain.limit.mockResolvedValue({ data: [remoteRow], error: null });

    const first = await loadWeeklyTopics();
    const second = await loadWeeklyTopics();

    expect(first.source).toBe('remote');
    expect(first.topics[0].title).toBe('Tema remoto');
    expect(first.version).toBe(3);
    expect(second.source).toBe('cache');
    expect(mocked.supabase.from).toHaveBeenCalledTimes(1);
    expect(getContentCacheStatus().count).toBe(1);
  });

  it('muestra un tema publicado localmente sin rebuild y sin red', async () => {
    const draft = createEmptyTopic('sales', 9);
    draft.title = 'Publicado localmente';
    saveCustomTopic(draft);
    chain.limit.mockImplementation(() => Promise.reject(new Error('sin red')));

    const result = await loadWeeklyTopics();

    expect(result.topics).toHaveLength(9);
    expect(result.topics.find(topic => topic.id === draft.id)?.title).toBe('Publicado localmente');
  });

  it('sirve caché vencida con aviso si el remoto falla', async () => {
    chain.limit.mockResolvedValue({ data: [remoteRow], error: null });
    await loadWeeklyTopics();

    setContentTtl(1);
    await new Promise(resolve => setTimeout(resolve, 10));
    chain.limit.mockImplementation(() => Promise.reject(new Error('sin red')));

    const result = await loadWeeklyTopics();

    expect(result.source).toBe('cache');
    expect(result.stale).toBe(true);
    expect(result.topics).toHaveLength(1);
  });
});
