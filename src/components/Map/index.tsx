'use client';

import { useEffect, useRef } from 'react';

import { Map as GoogleMap } from '@vis.gl/react-google-maps';
import { XIcon } from 'lucide-react';

import GreystarLogo from '@/assets/svg/GreystarLogo';
import { useDisplayMode, useRequestDisplayMode, useWidgetProps } from '@/hooks';
import { cn } from '@/lib/utils';
import { Property } from '@/types/property';

import ActivePropertyDetails from './ActivePropertyDetails';
import ActivePropertyTeaser from './ActivePropertyTeaser';
import PropertyMarkers from './PropertyMarkers';
import { useMapStore } from './mapStore';

interface MapProps {
  className?: string;
  defaultCenter?: {
    lat: number;
    lng: number;
  };
  defaultZoom?: number;
  gestureHandling?: 'greedy' | 'none' | 'auto';
  disableDefaultUI?: boolean;
}

export default function Map({
  className,
  defaultCenter = { lat: 38.899939, lng: -95.5795 },
  defaultZoom = 5,
  gestureHandling = 'greedy',
  disableDefaultUI = true
}: MapProps) {
  const properties = useWidgetProps<{ properties: Property[] }>();
  const activePropertyRef = useRef<HTMLDivElement>(null);
  const isFullscreen = useDisplayMode() === 'fullscreen';
  // const isFullscreen = true;
  const requestDisplayMode = useRequestDisplayMode();
  const propertiesRef = useRef<HTMLDivElement>(null);
  const {
    activeProperty,
    setActiveProperty
    // properties,
    // setProperties
  } = useMapStore();

  // useEffect(() => {
  // 	setProperties();
  // }, []);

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

  // console.log(properties);

  return (
    <div
      className={cn(
        'max-h-[400px] min-h-[400px] sm:max-h-[500px] sm:min-h-[500px]',
        { 'max-h-[unset]': isFullscreen }
      )}
    >
      <GreystarLogo className='pointer-events-none absolute top-4 left-1/2 z-50 w-24 -translate-x-1/2' />
      {!isFullscreen && (
        <button
          aria-label='Enter fullscreen'
          data-expand-button
          className='fixed top-4 right-4 z-50 cursor-pointer rounded-full bg-white p-2.5 text-slate-700 shadow-lg ring-1 ring-slate-900/10 transition-colors hover:bg-slate-50'
          onClick={() => requestDisplayMode('fullscreen')}
        >
          <svg
            className='h-5 w-5'
            fill='none'
            stroke='currentColor'
            strokeWidth={1.5}
            viewBox='0 0 24 24'
            aria-hidden='true'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15'
            />
          </svg>
        </button>
      )}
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
                {properties.properties.map((property) => (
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
          {properties && <PropertyMarkers />}
        </GoogleMap>
      </div>
    </div>
  );
}
