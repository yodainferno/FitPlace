import Link from 'next/link';
import { PhotoFigure, type Photo } from '@/src/entities/photo';
import type { LoadState } from '@/src/shared/model';

export async function PlaceDetailsPhotos({
  placeId,
  photosPromise,
}: {
  placeId: string;
  photosPromise: Promise<LoadState<Photo[]>>;
}) {
  const result = await photosPromise;

  if (result.state !== 'success') {
    return (
      <p role="alert" className="text-sm text-destructive">
        Не удалось загрузить фотографии.
      </p>
    );
  }

  const photo = result.data[0];
  if (!photo) {
    return (
      <p className="text-sm text-muted-foreground">Фотографий пока нет.</p>
    );
  }

  return (
    <div>
      <Link
        href={`/places/${encodeURIComponent(placeId)}/photos`}
        className="mb-5 block text-sm text-primary"
      >
        Все фотографии
      </Link>
      <PhotoFigure photo={photo} />
    </div>
  );
}
