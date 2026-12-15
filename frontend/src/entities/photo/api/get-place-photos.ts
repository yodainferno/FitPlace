import 'server-only';

import { requestJson } from '@/src/shared/api';
import { checkPhotosSchema } from '../model/photo-schema';

export async function getPlacePhotos(placeId: string, limit?: number) {
  return requestJson({
    path: '/photos',
    modifyUrl: (url) => {
      url.searchParams.set('placeId', placeId);
      if (limit !== undefined) url.searchParams.set('_limit', String(limit));
      return url;
    },
    checkResponseSchema: checkPhotosSchema,
  });
}
