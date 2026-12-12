/**
 * learningEvents: resolución tolerante de companyId, insert defensivo
 * y cola de reintentos en localStorage.
 */

jest.mock('../supabase', () => {
  const usersChain: any = {};
  usersChain.select = jest.fn(() => usersChain);
  usersChain.eq = jest.fn(() => usersChain);
  usersChain.maybeSingle = jest.fn(async () => ({ data: null, error: null }));

  const eventsChain: any = {};
  eventsChain.insert = jest.fn(() => eventsChain);
  eventsChain.select = jest.fn(() => eventsChain);
  eventsChain.maybeSingle = jest.fn(async () => ({ data: { id: 'evt-1' }, error: null }));

  return {
    isSupabaseConfigured: true,
    supabase: {
      from: jest.fn((table: string) => (table === 'users' ? usersChain : eventsChain))
    },
    __usersChain: usersChain,
    __eventsChain: eventsChain
  };
});

import {
  flushLearningEventQueue,
  getCompanyIdForUser,
  recordLearningEvent,
  resolveCompanyId
} from './learningEvents';

const mocked = require('../supabase') as any;
const usersChain = mocked.__usersChain;
const eventsChain = mocked.__eventsChain;
const QUEUE_KEY = 'escala:learning-events-retry:v1';

beforeEach(() => {
  window.localStorage.clear();
  // react-scripts aplica resetMocks: las implementaciones se reconstruyen aquí.
  mocked.supabase.from.mockImplementation((table: string) => (table === 'users' ? usersChain : eventsChain));
  usersChain.select.mockImplementation(() => usersChain);
  usersChain.eq.mockImplementation(() => usersChain);
  usersChain.maybeSingle.mockImplementation(async () => ({ data: null, error: null }));
  eventsChain.insert.mockImplementation(() => eventsChain);
  eventsChain.select.mockImplementation(() => eventsChain);
  eventsChain.maybeSingle.mockImplementation(async () => ({ data: { id: 'evt-1' }, error: null }));
});

describe('getCompanyIdForUser', () => {
  it('lee defaultCompanyId y default_company_id de user_metadata', () => {
    expect(getCompanyIdForUser({ user_metadata: { defaultCompanyId: 'c-1' } })).toBe('c-1');
    expect(getCompanyIdForUser({ user_metadata: { default_company_id: 'c-2' } })).toBe('c-2');
    expect(getCompanyIdForUser({ default_company_id: 'c-3' })).toBe('c-3');
  });

  it('devuelve undefined para shapes inválidos o vacíos', () => {
    expect(getCompanyIdForUser(null)).toBeUndefined();
    expect(getCompanyIdForUser(undefined)).toBeUndefined();
    expect(getCompanyIdForUser('string')).toBeUndefined();
    expect(getCompanyIdForUser({ user_metadata: { defaultCompanyId: '   ' } })).toBeUndefined();
    expect(getCompanyIdForUser({ user_metadata: { defaultCompanyId: 42 } })).toBeUndefined();
    expect(getCompanyIdForUser({})).toBeUndefined();
  });
});

describe('resolveCompanyId', () => {
  it('usa el companyId del usuario o cae a personal', () => {
    expect(resolveCompanyId({ user_metadata: { defaultCompanyId: 'c-9' } })).toBe('c-9');
    expect(resolveCompanyId(null)).toBe('personal');
    expect(resolveCompanyId({})).toBe('personal');
  });
});

describe('recordLearningEvent', () => {
  const baseInput = { companyId: 'company-x', userId: 'u-1', eventType: 'lesson_completed' as const };

  it('inserta el evento con mapeo snake_case y devuelve el id', async () => {
    const result = await recordLearningEvent({ ...baseInput, moduleKey: 'sales-1', lessonKey: 'lesson-2' });

    expect(result).toEqual({ ok: true, eventId: 'evt-1' });
    expect(eventsChain.insert).toHaveBeenCalledWith(expect.objectContaining({
      company_id: 'company-x',
      user_id: 'u-1',
      event_type: 'lesson_completed',
      module_key: 'sales-1',
      lesson_key: 'lesson-2',
      quiz_key: null,
      session_id: null,
      event_properties: {}
    }));
  });

  it('omite el evento (skipped) si no hay companyId ni se puede resolver', async () => {
    const result = await recordLearningEvent({ eventType: 'quiz_completed' });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.skipped).toBe(true);
      expect(result.error.message).toContain('company_id');
    }
    expect(eventsChain.insert).not.toHaveBeenCalled();
  });

  it('resuelve companyId desde la tabla users cuando no viene en el input', async () => {
    usersChain.maybeSingle.mockImplementation(async () => ({ data: { default_company_id: 'c-db' }, error: null }));

    const result = await recordLearningEvent({ userId: 'u-9', eventType: 'action_completed' });

    expect(result.ok).toBe(true);
    expect(eventsChain.insert).toHaveBeenCalledWith(expect.objectContaining({ company_id: 'c-db' }));
  });

  it('encola en localStorage cuando el insert falla y shouldQueue=true', async () => {
    eventsChain.maybeSingle.mockImplementation(async () => ({ data: null, error: { message: 'rls' } }));

    const result = await recordLearningEvent(baseInput);

    expect(result.ok).toBe(false);
    const queued = JSON.parse(window.localStorage.getItem(QUEUE_KEY) || '[]');
    expect(queued).toHaveLength(1);
    expect(queued[0].eventType).toBe('lesson_completed');
  });

  it('no encola cuando shouldQueue=false', async () => {
    eventsChain.maybeSingle.mockImplementation(async () => ({ data: null, error: { message: 'rls' } }));

    await recordLearningEvent(baseInput, false);

    expect(window.localStorage.getItem(QUEUE_KEY)).toBeNull();
  });
});

describe('flushLearningEventQueue', () => {
  it('reenvía los eventos encolados y limpia la cola', async () => {
    window.localStorage.setItem(QUEUE_KEY, JSON.stringify([
      { companyId: 'c1', eventType: 'diagnostic_completed' },
      { companyId: 'c2', eventType: 'lesson_completed' }
    ]));

    await flushLearningEventQueue();

    expect(eventsChain.insert).toHaveBeenCalledTimes(2);
    expect(window.localStorage.getItem(QUEUE_KEY)).toBeNull();
  });

  it('re-encola el evento que vuelve a fallar', async () => {
    window.localStorage.setItem(QUEUE_KEY, JSON.stringify([
      { companyId: 'c1', eventType: 'quiz_completed' }
    ]));
    eventsChain.maybeSingle.mockImplementation(async () => ({ data: null, error: { message: 'sigue fallando' } }));

    await flushLearningEventQueue();

    const queued = JSON.parse(window.localStorage.getItem(QUEUE_KEY) || '[]');
    expect(queued).toHaveLength(1);
    expect(queued[0].eventType).toBe('quiz_completed');
  });

  it('no hace nada con cola vacía', async () => {
    await flushLearningEventQueue();
    expect(eventsChain.insert).not.toHaveBeenCalled();
  });
});
