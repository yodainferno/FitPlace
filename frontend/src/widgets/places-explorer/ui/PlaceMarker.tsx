'use client';

import { memo, type Dispatch, type SetStateAction } from 'react';
import { Marker } from 'react-map-gl/maplibre';
import {
  getPlaceRecommendationLabel,
  getPlaceRecommendationMarkerClassName,
  PlaceMapPin,
  type PlaceOnMap,
} from '@/src/entities/place';
import { cn } from '@/src/shared/lib';

type PlaceMarkerProps = {
  place: PlaceOnMap;
  highlight: boolean;
  descriptionId?: string;
  offset: [number, number];
  onHover: Dispatch<SetStateAction<string | null>>;
  onClearHover: (placeId: string) => void;
  onClickPlace: (place: PlaceOnMap) => void;
};

export const PlaceMarker = memo(function PlaceMarker({
  place,
  highlight,
  descriptionId,
  offset,
  onHover,
  onClearHover,
  onClickPlace,
}: PlaceMarkerProps) {
  return (
    <Marker
      latitude={place.location.latitude}
      longitude={place.location.longitude}
      anchor="center"
      offset={offset}
      style={highlight ? { zIndex: 3 } : undefined}
      ref={(marker) => {
        // Interaction and accessibility belong to the inner button.
        const element = marker?.getElement();
        element?.setAttribute('role', 'presentation');
        element?.setAttribute('aria-label', '');
        element?.removeAttribute('tabindex');
      }}
    >
      <button
        type="button"
        data-place-id={place.id}
        aria-label={`Открыть место: ${place.name}. ${getPlaceRecommendationLabel(place.recommendation)}`}
        aria-haspopup="dialog"
        aria-pressed={highlight}
        aria-describedby={descriptionId}
        className={cn(
          'flex size-11 items-center justify-center rounded border-0 bg-transparent p-0 drop-shadow-[0_2px_2px_rgb(36_40_43_/_25%)]',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
          // Scale around the SVG tip at (12, 22) in its 24x24 viewBox.
          '[&>span]:origin-[50%_91.666667%] [&>span]:transition-transform motion-reduce:[&>span]:transition-none',
          getPlaceRecommendationMarkerClassName(place.recommendation),
          'hover:brightness-90',
          highlight && '[&>span]:scale-150',
        )}
        onMouseEnter={() => onHover(place.id)}
        onMouseLeave={() => onClearHover(place.id)}
        onFocus={() => onHover(place.id)}
        onBlur={() => onClearHover(place.id)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onHover(null);
        }}
        onClick={(event) => {
          event.currentTarget.focus();
          onHover(null);
          onClickPlace(place);
        }}
      >
        <PlaceMapPin value={place.recommendation} />
      </button>
    </Marker>
  );
});
