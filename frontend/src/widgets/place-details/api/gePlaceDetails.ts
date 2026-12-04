import 'server-only';

import {
  type LoadState,
  ErrorState,
  createSuccessState,
} from '@/src/shared/model';
import { checkPlaceDetailSchema, Place } from '@/src/entities/place';

export async function gePlaceDetails(
  id: Place['id'],
): Promise<LoadState<Place>> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_URL;
    if (!baseUrl) {
      throw new Error('NEXT_PUBLIC_MOCK_API_URL is not configured');
    }

    if (!id) {
      throw new Error('Not place_id provided');
    }

    const response = await fetch(`${baseUrl}/places/${id}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      throw new Error(`Places API returned ${response.status}`);
    }

    const data: unknown = await response.json();
    return createSuccessState(checkPlaceDetailSchema(data));
  } catch (error) {
    console.error('Failed to load published places:', error);
    return ErrorState;
  }
}
