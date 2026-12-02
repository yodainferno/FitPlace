import { PlaceDetailsModal } from '@/src/widgets/place-details';

export default function PlaceModalPage({
  children,
}: LayoutProps<'/places/[id]'>) {
  return <PlaceDetailsModal>{children}</PlaceDetailsModal>;
}
