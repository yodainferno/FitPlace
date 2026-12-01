import Link from 'next/link';
import { PlaceDetails } from '@/src/_pages/place-details';

export default async function PlacePage({ params }: PageProps<'/places/[id]'>) {
  const { id } = await params;

  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <Link href="/places" className="mb-6 inline-block underline">
        К списку мест
      </Link>
      <PlaceDetails id={id} />
    </main>
  );
}
