import { requestApi } from '@/src/shared/api/index.client';
import { checkFavoritesSchema } from '../model/favorites-schema';

export async function getFavorites() {
  console.log('getFavorites', Date.now());
  return requestApi({
    path: `/favorites`,
    checkResponseSchema: checkFavoritesSchema,
  });
}
