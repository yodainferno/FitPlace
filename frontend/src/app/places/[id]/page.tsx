import { PlaceDetails } from '@/src/widgets/place-details';

export default async function PlaceDetailsPage({
  params,
}: PageProps<'/places/[id]'>) {
  const { id } = await params;

  return <PlaceDetails id={id} />;
}
