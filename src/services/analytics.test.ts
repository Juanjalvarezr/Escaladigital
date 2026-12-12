/** analytics.ts nunca lanza: los eventos son telemetría, no bloquean la UI. */

jest.mock('../supabase', () => {
  const chain: any = {};
  chain.insert = jest.fn(async () => ({ data: null, error: null }));
  return {
    isSupabaseConfigured: true,
    supabase: { from: jest.fn(() => chain) },
    __chain: chain
  };
});

import { analytics } from './analytics';

const mocked = require('../supabase') as any;
const chain = mocked.__chain;

beforeEach(() => {
  mocked.supabase.from.mockImplementation(() => chain);
  chain.insert.mockImplementation(async () => ({ data: null, error: null }));
});

describe('analytics.trackEvent', () => {
  it('inserta el evento con los campos mapeados a snake_case', async () => {
    await analytics.trackEvent({
      companyId: 'company-1',
      userId: 'user-1',
      sessionId: 'sess-1',
      eventName: 'lesson_completed',
      eventProperties: { score: 90 },
      pagePath: '/area/sales',
      referrer: 'https://google.com',
      userAgent: 'jest-agent'
    });

    expect(mocked.supabase.from).toHaveBeenCalledWith('analytics_events');
    expect(chain.insert).toHaveBeenCalledWith({
      company_id: 'company-1',
      user_id: 'user-1',
      session_id: 'sess-1',
      event_name: 'lesson_completed',
      event_properties: { score: 90 },
      page_path: '/area/sales',
      referrer: 'https://google.com',
      user_agent: 'jest-agent'
    });
  });

  it('rellena opcionales con null y usa navigator.userAgent por defecto', async () => {
    await analytics.trackEvent({ companyId: 'personal', eventName: 'page_view' });

    const payload = chain.insert.mock.calls[0][0];
    expect(payload.user_id).toBeNull();
    expect(payload.session_id).toBeNull();
    expect(payload.page_path).toBeNull();
    expect(payload.referrer).toBeNull();
    expect(payload.event_properties).toEqual({});
    expect(typeof payload.user_agent).toBe('string');
  });

  it('traga errores de red sin lanzar', async () => {
    chain.insert.mockImplementation(() => Promise.reject(new Error('db caída')));

    await expect(analytics.trackEvent({ companyId: 'c', eventName: 'x' })).resolves.toBeUndefined();
  });
});

describe('analytics.trackToolClick', () => {
  it('inserta el click en tool_clicks con metadata por defecto', async () => {
    await analytics.trackToolClick({ companyId: 'c1', toolKey: 'drive', toolUrl: 'https://x' });

    expect(mocked.supabase.from).toHaveBeenCalledWith('tool_clicks');
    expect(chain.insert).toHaveBeenCalledWith({
      company_id: 'c1',
      user_id: null,
      tool_key: 'drive',
      tool_url: 'https://x',
      source_type: null,
      source_id: null,
      metadata: {}
    });
  });

  it('traga errores sin lanzar', async () => {
    chain.insert.mockImplementation(() => Promise.reject(new Error('boom')));
    await expect(analytics.trackToolClick({ companyId: 'c', toolKey: 'k' })).resolves.toBeUndefined();
  });
});
