import { getPlacesByCategory } from '../api/getPlacesByCategory';
import { AlertCircle } from 'lucide-react';
import { PlaceCatalogCard } from '@/src/entities/place';
import { checkPhotosSchema } from '@/src/entities/photo';
import { requestJson } from '@/src/shared/api';
import { getCategoryById } from '@/src/entities/category';
import { notFound } from 'next/navigation';

export async function CategoriesList({
  children,
  params,
  searchParams,
}: PageProps<'/categories/[category]'> & { children: React.ReactNode }) {
  const { category } = await params;
  const { q: _q } = await searchParams;
  const q: string = (_q instanceof Array ? _q[0] : _q) ?? '';

  const responseCategory = await getCategoryById(category);
  if (responseCategory.state === 'error') {
    if (responseCategory.status === 404) {
      notFound();
    } else {
      throw new Error('Не удалось загрузить категорию');
    }
  }

  const [response, photos] = await Promise.all([
    getPlacesByCategory(category, q),
    requestJson({
      path: '/photos',
      checkResponseSchema: checkPhotosSchema,
      revalidate: 300,
    }),
  ]);

  const covers = new Map<string, string>();
  if (photos.state === 'success')
    for (const photo of photos.data)
      if (!covers.has(photo.placeId)) covers.set(photo.placeId, photo.url);
  return (
    <>
      <h1 className="text-3xl font-semibold">
        {responseCategory.state === 'success' && responseCategory.data.name}
      </h1>
      {children}
      {response.state !== 'success' ? (
        <p role="alert" className="flex gap-2">
          <AlertCircle />
          Не удалось загрузить места
        </p>
      ) : response.data.length === 0 ? (
        <p>
          {q
            ? 'Ничего не найдено. Измените запрос.'
            : 'В этой категории пока нет мест.'}
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {response.data.map((place) => (
            <PlaceCatalogCard
              key={place.id}
              place={place}
              cover={covers.get(place.id)}
            />
          ))}
        </div>
      )}
    </>
  );
}
