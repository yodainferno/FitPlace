'use client';

import { memo } from 'react';
import { ChevronRight, MapPin } from 'lucide-react';
import { cn } from '@/src/shared/lib';
import { getPlaceCategoryLabel } from '../../model/place-labels';
import type { PlaceOnMap } from '../../model/types/place';
import { PlaceRecommendationBadge } from '../PlaceRecommendationBadge/PlaceRecommendationBadge';

type PlaceCardProps = {
  place: PlaceOnMap;
  highlight: boolean;
  onClick?: (place: PlaceOnMap) => void;
};

export const PlaceCard = memo(function PlaceCard({
  place,
  highlight,
  onClick,
}: PlaceCardProps) {
  return (
    <button
      type="button"
      className={cn(
        'flex w-full flex-col gap-1.5 border-0 border-b border-l-[3px] border-b-border bg-background px-3.5 py-3 text-left text-foreground',
        'focus-visible:relative focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-primary',
        highlight
          ? 'border-l-secondary bg-secondary/8 hover:bg-secondary/12'
          : 'border-l-transparent hover:bg-surface',
      )}
      aria-haspopup="dialog"
      aria-pressed={highlight}
      onClick={(event) => {
        event.currentTarget.focus();
        onClick?.(place);
      }}
    >
      <span className="text-[11px] font-semibold text-primary">
        {getPlaceCategoryLabel(place.category)}
      </span>
      <span className="flex items-start justify-between gap-3">
        <span className="text-sm leading-[1.4] font-semibold wrap-anywhere">
          {place.name}
        </span>
        <ChevronRight
          size={16}
          className="mt-0.5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      </span>
      <span className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground wrap-anywhere">
        <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
        <span>{place.location.address}</span>
      </span>
      <PlaceRecommendationBadge value={place.recommendation} />
    </button>
  );
});
