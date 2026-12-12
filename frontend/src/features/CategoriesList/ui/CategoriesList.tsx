import { getPlacesByCategory } from '../api/getPlacesByCategory';
import { AlertCircle } from 'lucide-react';
import { PlaceCard, PlaceOnMap } from '@/src/entities/place';
import { getCategoryById } from '@/src/entities/category';
import { notFound } from 'next/navigation';

export async function CategoriesList({
  params,
  searchParams,
}: PageProps<'/categories/[category]'>) {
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

  const response = await getPlacesByCategory(category, q);

  if (response.state !== 'success') {
    return (
      <article role="alert" className="space-y-3 py-6">
        <AlertCircle
          size={28}
          className="text-destructive"
          aria-hidden="true"
        />
        <h1 className="text-xl font-semibold">Не удалось загрузить место</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Информация об этом месте недоступна.
        </p>
      </article>
    );
  }

  const places = response.data;

  return (
    <>
      {places.map((place) => (
        <PlaceCard key={place.id} place={place as PlaceOnMap} />
      ))}
    </>
  );
}
