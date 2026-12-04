import { PlacesPage } from '@/src/_pages/places';

export default function PlacesLayout({ children }: LayoutProps<'/places'>) {
  return (
    <>
      <PlacesPage />
      {children}
    </>
  );
}
