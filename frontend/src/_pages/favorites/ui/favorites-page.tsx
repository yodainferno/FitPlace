'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Heart, LogIn, Map, RefreshCw } from 'lucide-react';
import { PlaceCatalogCard } from '@/src/entities/place';
import { useFavorites } from '@/src/features/favorite';
import { authClient } from '@/src/shared/lib/auth-client';
import { Skeleton } from '@/src/shared/ui/skeleton';
import { getFavoritePlaces } from '../api/get-favorite-places';

export function FavoritesPage() {
  const { data: session, isPending, error, refetch } = authClient.useSession();

  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-5 py-7 map:px-8">
      <div className="mx-auto max-w-6xl space-y-5">
        <h1 className="text-3xl font-semibold">Избранное</h1>
        {isPending ? (
          <Skeleton label="Проверяем вход" />
        ) : error ? (
          <LoadError retry={refetch} />
        ) : session ? (
          <FavoritesList userId={session.user.id} />
        ) : (
          <Link
            href="/auth?from=/favorites"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <LogIn size={18} />
            Войти, чтобы увидеть свои места
          </Link>
        )}
      </div>
    </main>
  );
}

function FavoritesList({ userId }: { userId: string }) {
  const favorites = useFavorites(userId);
  const ids = favorites.data ?? [];
  const places = useQuery({
    queryKey: ['favorite-places', userId, ids],
    queryFn: () => getFavoritePlaces(ids),
    enabled: ids.length > 0,
  });

  if (favorites.isError) return <LoadError retry={favorites.refetch} />;
  if (places.isError) return <LoadError retry={places.refetch} />;
  if (favorites.isPending || (ids.length > 0 && places.isPending)) {
    return <Skeleton label="Загружаем избранное" />;
  }

  const cards = places.data ?? [];
  if (!cards.length) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <Heart className="text-secondary" size={32} />
        <p>
          {ids.length
            ? 'Сохранённые места больше недоступны'
            : 'В избранном пока нет мест'}
        </p>
        <Link
          href="/places"
          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
        >
          <Map size={17} />
          Открыть карту
        </Link>
      </div>
    );
  }

  return (
    <>
      {cards.length < ids.length && (
        <p className="text-sm text-muted-foreground">
          Некоторые сохранённые места больше недоступны.
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((place) => (
          <PlaceCatalogCard key={place.id} place={place} />
        ))}
      </div>
    </>
  );
}

function LoadError({ retry }: { retry: () => void }) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-3">
      Не удалось загрузить избранное.
      <button
        type="button"
        onClick={() => retry()}
        className="inline-flex items-center gap-2 text-primary hover:underline"
      >
        <RefreshCw size={16} />
        Повторить
      </button>
    </div>
  );
}
