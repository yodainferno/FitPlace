import {
  getPlacePhotoById,
  PhotoFigure,
  PhotoModal,
} from '@/src/entities/photo';
import { notFound } from 'next/navigation';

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
    <PhotoModal>
      dialog
      <PhotoFigure photo={result.data} />
    </PhotoModal>
  );
}
