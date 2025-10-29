'use client';

import { useCallback } from 'react';

import type { Marker } from '@googlemaps/markerclusterer';
import { AdvancedMarker, useMap } from '@vis.gl/react-google-maps';

import BuildingIcon from '@/assets/svg/BuildingIcon';
import { useDisplayMode } from '@/hooks';
import { cn, formatPrice } from '@/lib/utils';
import { Property } from '@/types/property';

import { useMapStore } from './mapStore';

interface PropertyMarkerProps {
  property: Property;
  setMarkerRef: (marker: Marker | null, key: string) => void;
}

export default function PropertyMarker({
  property,
  setMarkerRef
}: PropertyMarkerProps) {
  const { setActiveProperty, activeProperty } = useMapStore();
  const isFullscreen = useDisplayMode() === 'fullscreen';

  const ref = useCallback(
    (marker: Marker | null) => {
      setMarkerRef(marker, property.uniqueId);
    },
    [setMarkerRef, property.uniqueId]
  );

  const map = useMap();

  function handleClick() {
    if (!map) return;

    setActiveProperty(property);

    map.panTo({
      lat: property.raw.latitude as number,
      lng: property.raw.longitude as number
    });
  }

  return (
    <AdvancedMarker
      ref={ref}
      position={{
        lat: property.raw.latitude,
        lng: property.raw.longitude
      }}
      title={property.raw.ec_brand}
      onClick={() => handleClick()}
    >
      <div
        className={cn(
          'cursor-pointer rounded-xl border border-black bg-[#0077d4] px-2 py-1 text-[11px] text-white shadow-lg transition-colors duration-200 hover:bg-[#0a2245]',
          {
            'bg-[#0a2245]': activeProperty?.uniqueId === property.uniqueId,
            'px-3 py-1 text-sm': isFullscreen
          }
        )}
        onClick={() => setActiveProperty(property)}
      >
        {property.raw.available_units === -1 ? (
          <BuildingIcon className={'size-5'} />
        ) : (
          <>{formatPrice(property.raw.ec_price as number)}</>
        )}
      </div>
    </AdvancedMarker>
  );
}
