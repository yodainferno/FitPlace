import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowUpRight } from 'lucide-react';
import type { PublishedPlace } from '../model/types/placeSchema';
import { PlaceRecommendationBadge } from './PlaceRecommendationBadge/PlaceRecommendationBadge';
import { getPlaceCategoryLabel } from '../model/place-labels';
export function PlaceCatalogCard({
  place,
  cover,
}: {
  place: PublishedPlace;
  cover?: string;
}) {
  return (
    <Link
      href={'/places/' + encodeURIComponent(place.id)}
      className="group flex gap-4 rounded-lg border border-border p-4 hover:border-primary focus-visible:outline-primary"
    >
      {cover ? (
        <Image
          unoptimized
          width={80}
          height={96}
          className="h-24 w-20 shrink-0 rounded-md object-cover"
          src={cover}
          alt=""
        />
      ) : (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
          <MapPin size={20} />
        </span>
      )}
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          {getPlaceCategoryLabel(place.category)}
          <ArrowUpRight size={16} />
        </div>
        <h2 className="font-semibold wrap-anywhere group-hover:text-primary">
          {place.name}
        </h2>
        <p className="text-sm text-muted-foreground">
          {place.location.address}
        </p>
        <PlaceRecommendationBadge value={place.recommendation} />
      </div>
    </Link>
  );
}
