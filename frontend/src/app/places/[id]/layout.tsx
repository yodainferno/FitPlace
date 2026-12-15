import { PlaceDetailsModal } from '@/src/widgets/place-details';

export default function PlaceModalPage({
  children,
  photo,
}: LayoutProps<'/places/[id]'>) {
  return (
    <>
      {photo}
      <PlaceDetailsModal>{children}</PlaceDetailsModal>
    </>
  );
}
