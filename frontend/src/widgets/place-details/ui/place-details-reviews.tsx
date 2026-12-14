import { PlaceReview } from '@/src/entities/review';
import { LoadState } from '@/src/shared/model';

export async function PlaceDetailsReviews({
  placeReviewsPromise,
}: {
  placeReviewsPromise: Promise<LoadState<PlaceReview[]>>;
}) {
  const reviewsResponse = await placeReviewsPromise;

  return (
    <>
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
    </>
  );
}
