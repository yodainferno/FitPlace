import 'server-only';

import { requestJson } from '@/src/shared/api';
import { type LoadState, createErrorState } from '@/src/shared/model';
import {
  checkPublishedPlacesSchema,
  type Place,
  type PublishedPlace,
} from '@/src/entities/place';

export async function getPlacesByCategory(
  category: Place['category'],
  query: string,
): Promise<LoadState<PublishedPlace[]>> {
  if (!category) {
    return createErrorState({ meta: 'No category provided' });
  }

  return requestJson({
    path: '/places',
    modifyUrl: (url) => {
      url.searchParams.set('category', category);
      url.searchParams.set('q', query);
      url.searchParams.set('publishState.status', 'PUBLISHED');
      return url;
    },
    checkResponseSchema: checkPublishedPlacesSchema,
    revalidate: 300,
    tags: ['places'],
  });
}
