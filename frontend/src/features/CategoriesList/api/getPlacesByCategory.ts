import 'server-only';

import {
  type LoadState,
  ErrorState,
  createSuccessState,
} from '@/src/shared/model';
import { checkPublishedPlacesSchema, Place } from '@/src/entities/place';

export async function getPlacesByCategory(
  category: Place['category'],
  query: string,
): Promise<LoadState<Place[]>> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_URL;
    if (!baseUrl) {
      throw new Error('NEXT_PUBLIC_MOCK_API_URL is not configured');
    }

    if (!category) {
      throw new Error('Not place_id provided');
    }

    const url = new URL(`${baseUrl}/places`);
    url.searchParams.set('category', category);
    url.searchParams.set('q', query);
    url.searchParams.set('publishState.status', 'PUBLISHED');

    const response = await fetch(url, {
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      throw new Error(`Places API returned ${response.status}`);
    }

    const data: unknown = await response.json();
    return createSuccessState(checkPublishedPlacesSchema(data));
  } catch (error) {
    console.error('Failed to load published places:', error);
    return ErrorState;
  }
}
