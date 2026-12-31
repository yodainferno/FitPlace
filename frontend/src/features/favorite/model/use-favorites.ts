import { useQuery } from '@tanstack/react-query';
import { getFavorites } from '../api/get-favorites';

export function useFavorites(userId?: string) {
  return useQuery({
    queryKey: ['favorites', userId],
    queryFn: getFavorites,
    enabled: Boolean(userId),
    refetchOnMount: false,
  });
}
