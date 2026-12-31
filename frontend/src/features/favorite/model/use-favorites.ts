import { useQuery } from '@tanstack/react-query';
import { getFavorites } from '../api/get-favorites';

export function useFavorites<T = string[]>(
  userId?: string,
  select?: (ids: string[]) => T,
) {
  return useQuery({
    queryKey: ['favorites', userId],
    queryFn: getFavorites,
    enabled: Boolean(userId),
    refetchOnMount: false,
    select,
  });
}
