import 'server-only';

import { requestJson } from '@/src/shared/api';
import { type LoadState, createErrorState } from '@/src/shared/model';
import { checkPlaceDetailSchema, type Place } from '@/src/entities/place';

export async function gePlaceDetails(
  id: Place['id'],
): Promise<LoadState<Place>> {
  if (!id) {
    return createErrorState({ meta: 'No place ID provided' });
  }
  // console.log('gePlaceDetails', (new Date()).getTime()/1000);

  return requestJson({
    path: `/places/${encodeURIComponent(id)}`,
    checkResponseSchema: checkPlaceDetailSchema,
    revalidate: 300,
    tags: [`place:${id}`],
  });
}
