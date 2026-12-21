import 'server-only';

import { requestJson } from '@/src/shared/api';
import {
  checkPlaceReviewsSchema,
  type PlaceReview,
} from '../model/place-review-schema';

export async function getPlaceReviews(placeId: string) {
  return requestJson<PlaceReview[]>({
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
