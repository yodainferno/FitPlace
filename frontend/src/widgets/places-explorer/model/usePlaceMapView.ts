'use client';

import { useCallback, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { updateSearchParams } from '@/src/shared/lib';
import {
  getMapViewParams,
  readMapViewState,
  type MapCoordinates,
  type MapViewState,
} from './map-view-state';

export function usePlaceMapView(fallbackLocation?: MapCoordinates) {
  const searchParams = useSearchParams();
  const mapView = useMemo(
    () => readMapViewState(searchParams, fallbackLocation),
    [searchParams, fallbackLocation],
  );

  useEffect(() => {
    if (!fallbackLocation || !mapView) return;

    // Publish the fallback before map loading can write its initial camera.
    updateSearchParams(getMapViewParams(mapView), 'replace');
  }, [fallbackLocation, mapView]);

  const setMapView = useCallback((view: MapViewState) => {
    updateSearchParams(getMapViewParams(view), 'replace');
  }, []);

  return { mapView, setMapView };
}
