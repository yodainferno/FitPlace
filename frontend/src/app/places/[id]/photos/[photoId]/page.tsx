import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPlacePhotoById, PhotoFigure } from '@/src/entities/photo';

export default async function PhotoViewPage({
  params,
}: PageProps<'/places/[id]/photos/[photoId]'>) {
  const { id: placeId, photoId } = await params;
  const result = await getPlacePhotoById(photoId);

  if (result.state !== 'success') {
    if (result.state === 'error' && result.status === 404) notFound();
    throw new Error('Не удалось загрузить фотографию');
  }

  if (result.data.placeId !== placeId) notFound();

  return (
    <div>
      <Link
        href={`/places/${encodeURIComponent(placeId)}`}
        className="mb-5 block text-sm text-primary"
      >
        К месту
      </Link>
      БОЛЬШОЕ ФОТО
      <PhotoFigure photo={result.data} />
    </div>
  );
}
