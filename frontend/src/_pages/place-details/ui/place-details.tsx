type PlaceDetailsProps = {
  id: string;
};

export function PlaceDetails({ id }: PlaceDetailsProps) {
  // TODO: Load the place by id, validate the response and handle notFound().
  return (
    <article className="space-y-4 wrap-anywhere">
      <h1 className="text-2xl font-semibold">Место</h1>
      <dl>
        <dt className="text-sm opacity-70">ID места</dt>
        <dd>{id}</dd>
      </dl>
    </article>
  );
}
