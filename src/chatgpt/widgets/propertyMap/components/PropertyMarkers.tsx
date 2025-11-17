'use client';

import { useCallback, useEffect, useState } from 'react';

import type { Marker } from '@googlemaps/markerclusterer';
import { MarkerClusterer } from '@googlemaps/markerclusterer';
import { useMap } from '@vis.gl/react-google-maps';

import { useDisplayMode, useWidgetProps } from '@/hooks';
import { Property } from '@/types/property';

import { setActiveProperty } from '../store';
import PropertyMarker from './PropertyMarker';

export default function PropertyMarkers({
  properties
}: {
  properties: Property[];
}) {
  const map = useMap();
  const [markers, setMarkers] = useState<{ [key: string]: Marker }>({});
  const clusterer = new MarkerClusterer({ map });
  // const properties = useWidgetProps<{ properties: Property[] }>();
  const isFullscreen = useDisplayMode() === 'fullscreen';
  // const { properties } = useMapStore();

  // useEffect(() => {
  //   setActiveProperty(null);
  // }, [properties]);

  useEffect(() => {
    const bounds = new google.maps.LatLngBounds();

    properties.forEach((property) => {
      bounds.extend({
        lat: property.raw.latitude,
        lng: property.raw.longitude
      });
    });

    map?.fitBounds(bounds, {
      left: isFullscreen ? 460 : 20,
      right: isFullscreen ? 60 : 20,
      top: 100,
      bottom: 100
    });
  }, [map, properties, isFullscreen]);

  useEffect(() => {
    if (!clusterer) return;
    clusterer.clearMarkers();
    clusterer.addMarkers(Object.values(markers));
  }, [markers]);

  const setMarkerRef = useCallback((marker: Marker | null, key: string) => {
    setMarkers((markers) => {
      if ((marker && markers[key]) || (!marker && !markers[key]))
        return markers;

      if (marker) {
        return { ...markers, [key]: marker };
      } else {
        const { [key]: _, ...newMarkers } = markers;
        return newMarkers;
      }
    });
  }, []);

  return (
    <>
      {properties.map((property) => (
        <PropertyMarker
          key={property.uniqueId}
          property={property}
          setMarkerRef={setMarkerRef}
        />
      ))}
    </>
  );
}
