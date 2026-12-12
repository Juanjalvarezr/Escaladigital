import { supabase } from '../supabase';
import { safeCallSoft } from '../utils/safeCall';

type EventProperties = Record<string, any>;

export const analytics = {
  trackEvent: async (params: {
    companyId: string;
    userId?: string;
    sessionId?: string;
    eventName: string;
    eventProperties?: EventProperties;
    pagePath?: string;
    referrer?: string;
    userAgent?: string;
  }) => {
    const {
      companyId,
      userId,
      sessionId,
      eventName,
      eventProperties,
      pagePath,
      referrer,
      userAgent
    } = params;

    try {
      await safeCallSoft(async () => {
        const res = await supabase.from('analytics_events').insert({
        company_id: companyId,
        user_id: userId ?? null,
        session_id: sessionId ?? null,
        event_name: eventName,
        event_properties: eventProperties ?? {},
        page_path: pagePath ?? null,
        referrer: referrer ?? null,
          user_agent: userAgent ?? (typeof navigator !== 'undefined' ? navigator.userAgent : null)
        });
        return res;
      }, { label: 'analytics.trackEvent', timeoutMs: 8000, retries: 0 });
    } catch {
      // ignore
    }
  },

  trackToolClick: async (params: {
    companyId: string;
    userId?: string;
    toolKey: string;
    toolUrl?: string;
    sourceType?: string;
    sourceId?: string;
    metadata?: EventProperties;
  }) => {
    const { companyId, userId, toolKey, toolUrl, sourceType, sourceId, metadata } = params;

    try {
      await safeCallSoft(async () => {
        const res = await supabase.from('tool_clicks').insert({
        company_id: companyId,
        user_id: userId ?? null,
        tool_key: toolKey,
        tool_url: toolUrl ?? null,
        source_type: sourceType ?? null,
        source_id: sourceId ?? null,
          metadata: metadata ?? {}
        });
        return res;
      }, { label: 'analytics.trackToolClick', timeoutMs: 8000, retries: 0 });
    } catch {
      // ignore
    }
  }
};
