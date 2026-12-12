import { useQuery } from '@tanstack/react-query';
import { supabase } from '../supabase';
import { MODULE_CATALOG } from '../types';
import { LESSONS_PER_MODULE, QUIZZES_PER_MODULE } from '../data/courseConfig';
import { isLabModuleId } from '../services/labProgress';

export interface AreaModuleProgress {
  id: string;
  title: string;
  description: string;
  completedLessons: number;
  totalLessons: number;
  completedQuizzes: number;
  totalQuizzes: number;
}

export interface AreaProgressResult {
  modules: AreaModuleProgress[];
  labDone: number;
}

export const fetchAreaProgress = async (
  areaId: string,
  userId: string | undefined,
  isGuest: boolean
): Promise<AreaProgressResult> => {
  const areaModules = MODULE_CATALOG[areaId as keyof typeof MODULE_CATALOG] || [];

  const emptyModules: AreaModuleProgress[] = areaModules.map((module) => ({
    id: module.id,
    title: module.name,
    description: module.description,
    completedLessons: 0,
    totalLessons: LESSONS_PER_MODULE,
    completedQuizzes: 0,
    totalQuizzes: QUIZZES_PER_MODULE
  }));

  if (isGuest || !userId) {
    return { modules: emptyModules, labDone: 0 };
  }

  const { data: realProgressData, error } = await supabase
    .from('user_progress')
    .select('module_id, completion_percentage, lessons_completed, status')
    .eq('user_id', userId)
    .limit(500);

  if (error) {
    return { modules: emptyModules, labDone: 0 };
  }

  const labRow = realProgressData?.find((p: any) => isLabModuleId(String(p.module_id || '')));
  const labDone = labRow && Array.isArray(labRow.lessons_completed) ? labRow.lessons_completed.length : 0;

  const modules = areaModules.map((module) => {
    const progressRecord = realProgressData?.find((p: any) => p.module_id === module.id);
    let completedLessonsCount =
      progressRecord && Array.isArray(progressRecord.lessons_completed)
        ? progressRecord.lessons_completed.length
        : 0;
    let completedQuiz = progressRecord && (Number(progressRecord.completion_percentage) || 0) >= 60 ? 1 : 0;

    try {
      const stored = window.localStorage.getItem(`escala:progress:${userId}:${module.id}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        const localCount = Array.isArray(parsed.lessons_completed) ? parsed.lessons_completed.length : 0;
        if (localCount > completedLessonsCount) completedLessonsCount = localCount;
        if (Number(parsed.completion_percentage) >= 60) completedQuiz = 1;
      }
    } catch {
      // ignore storage errors
    }

    return {
      id: module.id,
      title: module.name,
      description: module.description,
      completedLessons: completedLessonsCount,
      totalLessons: LESSONS_PER_MODULE,
      completedQuizzes: completedQuiz,
      totalQuizzes: QUIZZES_PER_MODULE
    };
  });

  return { modules, labDone };
};

export const useAreaProgress = (
  areaId: string | undefined,
  userId: string | undefined,
  isGuest: boolean
) => {
  return useQuery({
    queryKey: ['area-progress', areaId || '', userId || 'guest', isGuest],
    queryFn: () => fetchAreaProgress(areaId || 'management', userId, isGuest),
    enabled: Boolean(areaId),
    staleTime: 1000 * 60 * 3,
    retry: 1
  });
};
