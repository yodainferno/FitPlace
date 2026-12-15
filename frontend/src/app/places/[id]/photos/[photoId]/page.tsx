import { redirect } from 'next/navigation';

export default async function PhotoViewPage({
  params,
}: PageProps<'/places/[id]/photos/[photoId]'>) {
  const { id: placeId } = await params;
  redirect(`/places/${encodeURIComponent(placeId)}/photos`);
}
