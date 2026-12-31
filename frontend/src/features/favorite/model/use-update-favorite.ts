import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateFavorite } from '@/src/features/favorite/api/update-favorite';

export function useUpdateFavorite(userId?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateFavorite,

    onSuccess: async (data, variables) => {
      // await queryClient.invalidateQueries({
      //   queryKey: ['favorites', userId],
      // });
      queryClient.setQueryData(['favorites', userId], (old: string[] = []) => {
        if (variables.makeFavorite) {
          if (old.includes(variables.placeId)) return old;
          return [variables.placeId, ...old];
        } else {
          return old.filter((id) => id !== variables.placeId);
        }
      });
    },

    onError: (error) => {
      console.error(error);
    },
  });
}
