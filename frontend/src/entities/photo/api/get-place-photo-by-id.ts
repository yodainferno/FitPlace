import 'server-only';

import { requestJson } from '@/src/shared/api';
import { checkPhotoSchema } from '../model/photo-schema';

export async function getPlacePhotoById(photoId: string) {
  return requestJson({
    path: `/photos/${photoId}`,
    checkResponseSchema: checkPhotoSchema,
  });
}
