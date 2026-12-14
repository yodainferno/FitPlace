import 'server-only';

import { requestJson } from '@/src/shared/api';
import {
  checkPlaceReviewsSchema,
  PlaceReview,
} from '../model/place-review-schema';
// import {duration} from "@/src/shared/lib/duration";

export async function getPlaceReviews(placeId: string) {
  // console.log('getPlaceReviews', (new Date()).getTime()/1000);
  // await duration(5000)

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
