import Link from 'next/link';
import { getPlacePhotos, PhotoFigure } from '@/src/entities/photo';

export default async function PhotosPage({
  params,
}: PageProps<'/places/[id]/photos'>) {
  const { id } = await params;
  const result = await getPlacePhotos(id);

  if (result.state !== 'success') {
    throw new Error('Не удалось загрузить фотографии');
  }

  return (
    <div>
      <Link
        href={`/places/${encodeURIComponent(id)}`}
        className="mb-5 block text-sm text-primary"
      >
        К месту
      </Link>
      <div className="space-y-4">
        {result.data.length === 0 ? (
          <p className="text-sm text-muted-foreground">Фотографий пока нет.</p>
        ) : (
          result.data.map((photo) => (
            <Link
              key={photo.id}
              href={`/places/${encodeURIComponent(id)}/photos/${encodeURIComponent(photo.id)}`}
              scroll={false}
              className="block"
            >
              <PhotoFigure photo={photo} />
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
