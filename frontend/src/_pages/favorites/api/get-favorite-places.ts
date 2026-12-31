import { checkPublishedPlacesSchema } from '@/src/entities/place';
import { requestJson } from '@/src/shared/api';

export async function getFavoritePlaces(ids: string[]) {
  if (!ids.length) return [];

  const result = await requestJson({
    path: '/places',
    modifyUrl: (url) => {
      url.searchParams.set('publishState.status', 'PUBLISHED');
      for (const id of ids) url.searchParams.append('id', id);
      return url;
    },
    checkResponseSchema: checkPublishedPlacesSchema,
  });

  if (result.state !== 'success') throw new Error('Не удалось загрузить места');

  // The catalog returns its own order, but favorites are newest first.
  const places = new Map(result.data.map((place) => [place.id, place]));
  return ids.flatMap((id) => places.get(id) ?? []);
}
