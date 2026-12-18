import 'server-only';

import { requestJson } from '@/src/shared/api';
import { checkPlaceDetailSchema } from '@/src/entities/place';

export async function updateWorkingHours(
  id: string,
  changes: { workingHours: string },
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
      about: {
        ...current.data.about,
        workingHours: changes.workingHours,
        description: current.data.about?.description ?? '',
      },
    },
    checkResponseSchema: checkPlaceDetailSchema,
  });
}
