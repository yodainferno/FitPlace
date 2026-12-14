import 'server-only';

import { requestJson } from '@/src/shared/api';
import { checkPlaceReviewsSchema } from '../model/place-review-schema';

export async function getPlaceReviews(placeId: string) {
  return requestJson({
    path: '/reviews',
    modifyUrl: (url) => {
      url.searchParams.set('placeId', placeId);
      url.searchParams.set('_sort', 'createdAt');
      url.searchParams.set('_order', 'desc');
      return url;
    },
    checkResponseSchema: checkPlaceReviewsSchema,
  });
}
