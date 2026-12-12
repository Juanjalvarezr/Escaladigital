import { useQuery } from '@tanstack/react-query';
import { fetchDashboardData, createEmptyProgress } from '../services/progressService';

export const useDashboardData = (
  userId: string | undefined,
  isRegistered: boolean,
  labCompletions: Record<string, string>
) => {
  const labKey = Object.keys(labCompletions || {}).sort().join(',');

  return useQuery({
    queryKey: ['dashboard-data', userId || 'guest', isRegistered, labKey],
    queryFn: () => fetchDashboardData(userId, isRegistered, labCompletions),
    staleTime: 1000 * 60 * 3, // 3 minutos en caché para navegación instantánea
    retry: 1,
    placeholderData: (prev) =>
      prev || {
        progress: createEmptyProgress(),
        diagnostic: null
      }
  });
};
