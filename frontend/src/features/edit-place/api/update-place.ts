import 'server-only';

import { requestJson } from '@/src/shared/api';
import { checkPlaceDetailSchema } from '@/src/entities/place';

export async function updatePlace(
  id: string,
  changes: { name: string; description: string },
) {
  const path = `/places/${encodeURIComponent(id)}`;
  const current = await requestJson({
    path,
    checkResponseSchema: checkPlaceDetailSchema,
  });
  if (current.state !== 'success') return current;

  // JSON Server replaces nested objects: preserve working hours explicitly.
  return requestJson({
    path,
    method: 'PATCH',
    body: {
      name: changes.name,
      about: {
        ...current.data.about,
        description: changes.description,
        workingHours: current.data.about?.workingHours ?? '',
      },
    },
    checkResponseSchema: checkPlaceDetailSchema,
  });
}
