import {
  AlertCircle,
  Camera,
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
import { gePlaceDetails } from '../api/gePlaceDetails';
import { getPlaceReviews } from '@/src/entities/review';

export async function PlaceDetails({ id }: { id: Place['id'] }) {
  const response = await gePlaceDetails(id);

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
  const reviewsResponse = await getPlaceReviews(place.id);
  const coordinates = place.location
    ? `${place.location.latitude.toFixed(5)}, ${place.location.longitude.toFixed(5)}`
    : 'Не указаны';

  return (
    <article className="min-w-0 space-y-6 wrap-anywhere">
      <header className="space-y-3">
        <p className="text-xs font-semibold text-primary">
          {getPlaceCategoryLabel(place.category)}
        </p>
        <h1 className="text-2xl leading-tight font-semibold">{place.name}</h1>
        <PlaceRecommendationBadge
          value={place.recommendation}
          showDescription
        />
      </header>

      <section aria-label="Фотографии места">
        <div className="grid aspect-[16/7] min-h-36 place-content-center justify-items-center gap-2 rounded-md border border-border bg-surface px-4 py-6 text-center text-muted-foreground">
          <Camera size={28} strokeWidth={1.5} aria-hidden="true" />
          <p className="text-sm">Фотографии ещё не добавлены</p>
        </div>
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
        {reviewsResponse.state !== 'success' ? (
          <p role="alert" className="text-sm text-destructive">
            Не удалось загрузить отзывы.
          </p>
        ) : reviewsResponse.data.length === 0 ? (
          <p className="text-sm text-muted-foreground">Отзывов пока нет.</p>
        ) : (
          <ul className="divide-y divide-border">
            {reviewsResponse.data.map((review) => (
              <li key={review.id} className="space-y-2 py-3">
                <p className="text-sm font-medium">{review.author}</p>
                <time
                  dateTime={review.createdAt}
                  className="text-xs text-muted-foreground"
                >
                  {new Intl.DateTimeFormat('ru-RU', {
                    dateStyle: 'medium',
                    timeZone: 'Europe/Moscow',
                  }).format(new Date(review.createdAt))}
                </time>
                <p className="text-sm leading-relaxed whitespace-pre-line">
                  {review.text}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="border-t border-border pt-4 text-xs text-muted-foreground">
        ID места: <span className="font-mono">{place.id}</span>
      </footer>
    </article>
  );
}
