import { Skeleton } from '@/src/shared/ui/skeleton';
import {
  AlertCircle,
  Clock3,
  LocateFixed,
  MapPin,
  UserRound,
} from 'lucide-react';
import {
  getPlaceCategoryLabel,
  PlaceRecommendationBadge,
  type Place,
} from '@/src/entities/place';
import { getPlaceDetails } from '../api/get-place-details';
import { PlaceDetailsReviews } from './place-details-reviews';
import { Suspense } from 'react';
import { getPlaceReviews } from '@/src/entities/review';
import { ErrorBoundary } from 'react-error-boundary';
import { getPlacePhotos } from '@/src/entities/photo';
import { PlaceDetailsPhotos } from './place-details-photos';
import { EditPlaceForm } from '@/src/features/edit-place';
import { EditWorkingHoursForm } from '@/src/features/edit-working-hours';
import { isModerator } from '@/src/shared/api/index.server';
import { FavoriteButton } from '@/src/features/favorite';

export async function PlaceDetails({ id }: { id: Place['id'] }) {
  const reviewsResponsePromise = getPlaceReviews(id);
  const photosResponsePromise = getPlacePhotos(id, 1);

  const [canEdit, response] = await Promise.all([
    isModerator(),
    getPlaceDetails(id),
  ]);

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

  const place = response.data;
  const coordinates = place.location
    ? `${place.location.latitude.toFixed(5)}, ${place.location.longitude.toFixed(5)}`
    : 'Не указаны';

  return (
    <article className="min-w-0 space-y-6 wrap-anywhere">
      <header className="space-y-3">
        <div className="flex justify-between">
          <p className="text-xs font-semibold text-primary">
            {getPlaceCategoryLabel(place.category)}
          </p>
          <FavoriteButton placeId={place.id} />
        </div>
        <h1 className="text-2xl leading-tight font-semibold">{place.name}</h1>
        <PlaceRecommendationBadge
          value={place.recommendation}
          showDescription
        />
      </header>

      <section aria-label="Фотографии места">
        <Suspense fallback={<Skeleton label="Загружаем фотографии…" />}>
          <ErrorBoundary
            fallback={<p role="alert">Не удалось загрузить фотографии.</p>}
          >
            <PlaceDetailsPhotos
              placeId={id}
              photosPromise={photosResponsePromise}
            />
          </ErrorBoundary>
        </Suspense>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold">О месте</h2>
        <p className="text-sm leading-7 whitespace-pre-line text-muted-foreground">
          {place.about?.description.trim() || 'Описание пока не добавлено.'}
        </p>
      </section>

      <dl className="grid grid-cols-1 gap-x-6 gap-y-5 border-t border-border pt-5 sm:grid-cols-2">
        <div className="grid min-w-0 grid-cols-[1.125rem_minmax(0,1fr)] items-start gap-x-3 gap-y-1 sm:col-span-2">
          <MapPin
            size={18}
            className="row-span-2 mt-0.5 text-primary"
            aria-hidden="true"
          />
          <dt className="text-xs text-muted-foreground">Адрес</dt>
          <dd className="text-sm leading-relaxed">
            {place.location?.address.trim() || 'Не указан'}
          </dd>
        </div>

        <div className="grid min-w-0 grid-cols-[1.125rem_minmax(0,1fr)] items-start gap-x-3 gap-y-1">
          <Clock3
            size={18}
            className="row-span-2 mt-0.5 text-primary"
            aria-hidden="true"
          />
          <dt className="text-xs text-muted-foreground">Часы работы</dt>
          <dd className="text-sm leading-relaxed whitespace-pre-line">
            {place.about?.workingHours.trim() || 'Не указаны'}
          </dd>
        </div>

        <div className="grid min-w-0 grid-cols-[1.125rem_minmax(0,1fr)] items-start gap-x-3 gap-y-1">
          <UserRound
            size={18}
            className="row-span-2 mt-0.5 text-primary"
            aria-hidden="true"
          />
          <dt className="text-xs text-muted-foreground">Добавил</dt>
          <dd className="text-sm leading-relaxed">
            {place.user_id?.trim() || 'Автор не указан'}
          </dd>
        </div>

        <div className="grid min-w-0 grid-cols-[1.125rem_minmax(0,1fr)] items-start gap-x-3 gap-y-1 sm:col-span-2">
          <LocateFixed
            size={18}
            className="row-span-2 mt-0.5 text-primary"
            aria-hidden="true"
          />
          <dt className="text-xs text-muted-foreground">Координаты</dt>
          <dd className="text-sm leading-relaxed tabular-nums">
            {coordinates}
          </dd>
        </div>
      </dl>

      <section
        aria-label="Отзывы о месте"
        className="space-y-3 border-t border-border pt-5"
      >
        <h2 className="text-base font-semibold">Отзывы</h2>
        <Suspense fallback={<Skeleton label="Загружаем отзывы…" />}>
          <ErrorBoundary
            fallback={<p role="alert">Не удалось загрузить отзывы.</p>}
          >
            <PlaceDetailsReviews placeReviewsPromise={reviewsResponsePromise} />
          </ErrorBoundary>
        </Suspense>
      </section>

      {canEdit && (
        <details className="space-y-4 rounded-lg border border-border p-4">
          <summary className="cursor-pointer text-sm font-semibold text-primary">
            Редактировать место
          </summary>
          <div id="edit-place" className="space-y-5">
            <EditPlaceForm
              key={place.id}
              id={place.id}
              name={place.name}
              description={place.about?.description ?? ''}
            />
            <EditWorkingHoursForm
              key={place.id}
              id={place.id}
              workingHours={place.about?.workingHours ?? ''}
            />
          </div>
        </details>
      )}

      <footer className="border-t border-border pt-4 text-xs text-muted-foreground">
        ID места: <span className="font-mono">{place.id}</span>
      </footer>
    </article>
  );
}
