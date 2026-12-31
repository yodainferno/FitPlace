import { requestApi } from '@/src/shared/api/index.client';
import { checkUpdateFavoriteSchema } from '../model/favorites-schema';

export async function updateFavorite({
  placeId,
  makeFavorite,
}: {
  placeId: string;
  makeFavorite: boolean;
}) {
  return requestApi({
    method: makeFavorite ? 'PUT' : 'DELETE',
    path: `/favorites/${placeId}`,
    checkResponseSchema: checkUpdateFavoriteSchema,
  });
}
