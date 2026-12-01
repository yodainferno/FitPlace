export default function PlacesLayout({
  children,
  modal,
}: LayoutProps<'/places'>) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
