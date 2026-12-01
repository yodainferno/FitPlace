import { PlaceDetails, PlaceDetailsModal } from '@/src/_pages/place-details';

export default async function PlaceModalPage({
  params,
}: PageProps<'/places/[id]'>) {
  const { id } = await params;

  return (
    <PlaceDetailsModal>
      <PlaceDetails id={id} />
    </PlaceDetailsModal>
  );
}
