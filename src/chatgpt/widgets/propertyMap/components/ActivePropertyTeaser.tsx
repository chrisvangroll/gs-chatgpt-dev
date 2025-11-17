import Image from 'next/image';

import { useMap } from '@vis.gl/react-google-maps';

import { Skeleton } from '@/components/Utility/Skeleton';
import { useRequestDisplayMode } from '@/hooks';
import { cn, formatPrice } from '@/lib/utils';
import { Property } from '@/types/property';

import { useMapStore } from '../store';

export default function ActivePropertyTeaser({
  property
}: {
  property: Property;
}) {
  const map = useMap();
  const requestDisplayMode = useRequestDisplayMode();
  const { setActiveProperty, activeProperty } = useMapStore();
  const isActive = activeProperty?.uniqueId === property.uniqueId;

  function handleClick() {
    requestDisplayMode('fullscreen');
    setActiveProperty(property);

    map?.panTo({
      lat: property?.raw.latitude as number,
      lng: property?.raw.longitude as number
    });

    map?.setZoom(17);
  }

  return (
    <div
      id={property.uniqueId}
      className={cn(
        'group relative grid h-[100px] w-full cursor-pointer grid-cols-[100px_1fr] items-center overflow-hidden rounded-lg bg-white shadow-lg transition-colors',
        { 'bg-[#f5ebdc]': isActive }
      )}
      onClick={handleClick}
    >
      <span
        className={
          'absolute inset-0 z-10 rounded-lg border-2 border-transparent transition-all group-hover:border-[#0077d4]'
        }
      />
      <div className={'relative h-full w-[100px]'}>
        {property.raw.ec_thumbnails?.[0] ? (
          <Image
            src={
              `${property.raw.ec_thumbnails?.[0]}?qlt=100&wid=500&fit=constrain` ||
              ''
            }
            alt={property.raw.ec_brand || ''}
            fill
            sizes={'(max-width: 768px) 100px'}
            className={'object-cover'}
            loading='lazy'
          />
        ) : (
          <Skeleton className={'h-full w-full'} />
        )}
      </div>
      <div className={'px-4 py-2'}>
        <h3 className={'mb-2 font-medium'}>{property.raw.ec_brand}</h3>
        {property.raw.available_units === -1 ? (
          <p className={'text-sm'}>
            Contact the community for more information on price and availability
          </p>
        ) : (
          <>
            <p className={'text-sm text-gray-500'}>
              {property.raw.available_units} available units
            </p>
            <p className={'text-sm'}>
              Base rent from {formatPrice(property.raw.min_price as number)}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
