import 'server-only';

import { requestJson } from '@/src/shared/api';
import { type LoadState } from '@/src/shared/model';
import {
  checkPublishedPlacesSchema,
  type PublishedPlace,
} from '@/src/entities/place';

export async function getAllPlaces(): Promise<LoadState<PublishedPlace[]>> {
  return requestJson({
    path: '/places',
    modifyUrl: (url) => {
      url.searchParams.set('publishState.status', 'PUBLISHED');
      return url;
    },
    checkResponseSchema: checkPublishedPlacesSchema,
    revalidate: 300,
    tags: ['places'],
  });
}
