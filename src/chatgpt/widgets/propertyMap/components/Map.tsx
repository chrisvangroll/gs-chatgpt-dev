'use client';

import { useEffect, useRef } from 'react';

import { Map as GoogleMap } from '@vis.gl/react-google-maps';
import { XIcon } from 'lucide-react';

import GreystarLogo from '@/assets/svg/GreystarLogo';
import FullscreenButton from '@/components/shared/FullscreenButton';
import { useDisplayMode, useRequestDisplayMode, useWidgetProps } from '@/hooks';
import { cn } from '@/lib/utils';
import { Property } from '@/types/property';

import { useMapStore } from '../store';
import ActivePropertyDetails from './ActivePropertyDetails';
import ActivePropertyTeaser from './ActivePropertyTeaser';
import PropertyMarkers from './PropertyMarkers';

interface MapProps {
  className?: string;
  defaultCenter?: {
    lat: number;
    lng: number;
  };
  defaultZoom?: number;
  gestureHandling?: 'greedy' | 'none' | 'auto';
  disableDefaultUI?: boolean;
  nearbyPlaces?: google.maps.places.Place[];
  searchQuery?: string;
  properties?: Property[];
}

export default function Map({
  className,
  defaultCenter = { lat: 38.899939, lng: -95.5795 },
  defaultZoom = 5,
  gestureHandling = 'greedy',
  disableDefaultUI = true,
  nearbyPlaces = [],
  searchQuery = '',
  properties = []
}: MapProps) {
  const activePropertyRef = useRef<HTMLDivElement>(null);
  const isFullscreen = useDisplayMode() === 'fullscreen';
  // const isFullscreen = true;

  const propertiesRef = useRef<HTMLDivElement>(null);
  const { activeProperty, setActiveProperty } = useMapStore();

  useEffect(() => {
    if (propertiesRef.current) {
      const propertyItem = propertiesRef.current.querySelector(
        `[id="${activeProperty?.uniqueId}"]`
      );
      if (propertyItem) {
        propertyItem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [activeProperty]);

  return (
    <div
      className={cn(
        'max-h-[400px] min-h-[400px] sm:max-h-[500px] sm:min-h-[500px]',
        { 'max-h-[unset]': isFullscreen }
      )}
    >
      <GreystarLogo className='pointer-events-none absolute top-4 left-1/2 z-50 w-24 -translate-x-1/2' />
      {!isFullscreen && <FullscreenButton />}
      <div className={'relative h-full overflow-hidden'}>
        <div
          className={cn(
            'pointer-events-none absolute bottom-0 z-50 flex w-full justify-center py-4 transition-all',
            {
              'top-0 right-0 items-start justify-between px-4 pb-30':
                isFullscreen
            }
          )}
        >
          {isFullscreen && (
            <div
              ref={propertiesRef}
              className={
                'scrollbar scrollbar-track-transparent scrollbar-thumb-transparent hover:scrollbar-thumb-[#0077d4] pointer-events-auto max-h-full overflow-y-auto transition-all duration-100'
              }
            >
              <div className={'flex w-[400px] flex-col gap-2'}>
                {properties.map((property) => (
                  // {properties.properties.map((property) => (
                  <ActivePropertyTeaser
                    key={property.uniqueId}
                    property={property}
                  />
                ))}
              </div>
            </div>
          )}
          {activeProperty && (
            <div
              ref={activePropertyRef}
              className={cn(
                'pointer-events-auto relative w-[80%] max-w-[500px] overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 starting:translate-y-full',
                { 'h-full w-full max-w-[400px]': isFullscreen }
              )}
            >
              <button
                className={
                  'absolute top-2 right-2 z-50 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white transition-colors hover:bg-gray-100'
                }
                onClick={() => setActiveProperty(null)}
              >
                <XIcon size={16} />
              </button>
              {!isFullscreen ? (
                <ActivePropertyTeaser property={activeProperty} />
              ) : (
                <ActivePropertyDetails
                  masterId={activeProperty.raw.master_id.toString()}
                />
              )}
            </div>
          )}
        </div>
        <GoogleMap
          className={cn('h-screen w-screen', className)}
          defaultCenter={defaultCenter}
          defaultZoom={defaultZoom}
          gestureHandling={gestureHandling}
          disableDefaultUI={disableDefaultUI}
          mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID!}
        >
          {properties.length > 0 && <PropertyMarkers properties={properties} />}
        </GoogleMap>
      </div>
    </div>
  );
}
