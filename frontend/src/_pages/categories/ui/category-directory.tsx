import Link from 'next/link';
import {
  Bike,
  Dumbbell,
  Footprints,
  Mountain,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { getCategories } from '@/src/entities/category';
import { checkPublishedPlacesSchema } from '@/src/entities/place';
import { requestJson } from '@/src/shared/api';
const styles: Record<string, [typeof Bike, string]> = {
  running: [Footprints, 'bg-amber-100 text-amber-800'],
  workout: [Dumbbell, 'bg-teal-100 text-teal-800'],
  cycling: [Bike, 'bg-sky-100 text-sky-800'],
  climbing: [Mountain, 'bg-rose-100 text-rose-800'],
};
export async function CategoryDirectory() {
  const [categories, places] = await Promise.all([
    getCategories(),
    requestJson({
      path: '/places?publishState.status=PUBLISHED',
      checkResponseSchema: checkPublishedPlacesSchema,
      revalidate: 300,
      tags: ['places'],
    }),
  ]);
  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-5 py-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-3xl font-semibold">Категории</h1>
        {categories.state !== 'success' ? (
          <p role="alert">Не удалось загрузить категории.</p>
        ) : !categories.data.length ? (
          <p>Категорий пока нет.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {categories.data.map((c) => {
              const [Icon, color] = styles[c.id] ?? [MapPin, 'bg-surface'];
              return (
                <Link
                  key={c.id}
                  href={'/categories/' + encodeURIComponent(c.id)}
                  className="group rounded-lg border border-border p-6 transition-colors hover:border-primary focus-visible:outline-primary"
                >
                  <div className="flex items-center justify-between">
                    <span className={'rounded-lg p-3 ' + color}>
                      <Icon size={28} />
                    </span>
                    <ArrowUpRight className="text-muted-foreground group-hover:text-primary" />
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-2">
                    <h2 className="text-xl font-semibold">{c.name}</h2>
                    {places.state === 'success' && (
                      <span className="text-sm text-muted-foreground">
                        Мест:{' '}
                        {places.data.filter((p) => p.category === c.id).length}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {c.description}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
