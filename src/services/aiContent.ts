import { isSupabaseConfigured, supabase } from '../supabase';
import { safeCallSoft } from '../utils/safeCall';
import type { LessonContent } from './gemini';

/**
 * Persistencia de Masterclasses IA por usuario (tabla `user_ai_content`).
 * Si la tabla no existe o Supabase no está configurado, falla en silencio:
 * el caché local sigue funcionando.
 */

const norm = (s: string) => s.toLowerCase().trim().replace(/\s+/g, ' ');

export const saveGeneratedContent = async (
  userId: string,
  areaId: string,
  topic: string,
  content: LessonContent,
  model?: string
): Promise<boolean> => {
  if (!isSupabaseConfigured || !userId) return false;
  const result = await safeCallSoft(async () => {
    const res = await supabase.from('user_ai_content').upsert(
      {
        user_id: userId,
        area_id: areaId.toLowerCase(),
        topic: norm(topic).slice(0, 200),
        content,
        model: model || null
      },
      { onConflict: 'user_id,area_id,topic' }
    );
    return res;
  }, { label: 'aiContent.save', timeoutMs: 8000, retries: 0 });
  return result.ok && !result.value.error;
};

export const loadGeneratedContent = async (
  userId: string,
  areaId: string,
  topic: string
): Promise<LessonContent | null> => {
  if (!isSupabaseConfigured || !userId) return null;
  const result = await safeCallSoft(async () => {
    const res = await supabase
      .from('user_ai_content')
      .select('content')
      .eq('user_id', userId)
      .eq('area_id', areaId.toLowerCase())
      .eq('topic', norm(topic).slice(0, 200))
      .maybeSingle();
    return res;
  }, { label: 'aiContent.load', timeoutMs: 8000, retries: 0 });

  if (!result.ok || result.value.error) return null;
  const content = (result.value.data as any)?.content;
  return content && typeof content === 'object' ? (content as LessonContent) : null;
};
