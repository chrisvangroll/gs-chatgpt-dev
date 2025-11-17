'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';

import Address from '@/components/Utility/Address';
import { Skeleton } from '@/components/Utility/Skeleton';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from '@/components/ui/carousel';

import { useMapStore } from '../store';

export default function ActivePropertyDetails({
  masterId
}: {
  masterId: string;
}) {
  const { propertyDetail, setPropertyDetail } = useMapStore();

  useEffect(() => {
    setPropertyDetail(masterId);
  }, [masterId, setPropertyDetail]);

  if (!propertyDetail) return null;

  // console.log(propertyDetail);

  return (
    <div className={'flex h-full flex-col'}>
      <div className={'relative h-[300px] w-[400px]'}>
        {propertyDetail.image.url ? (
          <Carousel
            className={'h-full w-full'}
            opts={{}}
          >
            <CarouselContent className={'h-full w-full'}>
              <CarouselItem className={'relative h-[300px] w-full'}>
                <Image
                  src={
                    `${propertyDetail.image.url}?qlt=100&wid=1000&fit=constrain` ||
                    ''
                  }
                  alt={propertyDetail.image.alt}
                  fill
                  sizes={'(max-width: 768px) 400px'}
                  className={'object-cover'}
                  priority
                />
              </CarouselItem>
              {propertyDetail.imageGallery.map((image) => (
                <CarouselItem
                  className={'relative h-[300px] w-full'}
                  key={image.url}
                >
                  <Image
                    src={`${image.url}?qlt=100&wid=400&fit=constrain`}
                    alt={image.alt}
                    fill
                    className={'object-cover'}
                    sizes={'(max-width: 768px) 400px'}
                    loading='lazy'
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div
              className={'absolute bottom-1 flex w-full justify-between px-2'}
            >
              <CarouselPrevious className={'static cursor-pointer'} />
              <CarouselNext className={'static cursor-pointer'} />
            </div>
          </Carousel>
        ) : (
          <Skeleton className={'h-full w-full'} />
        )}
      </div>
      <div className={'flex flex-col gap-2 overflow-y-auto px-4 py-8'}>
        <div>
          <h2 className={'mb-1 text-2xl font-semibold'}>
            {propertyDetail.name}
          </h2>
          <div className={'text-sm text-gray-500'}>
            {propertyDetail.availableUnits ? (
              <p>{propertyDetail.availableUnits.length} available units</p>
            ) : (
              <p>
                Contact the community for more information on price and
                availability
              </p>
            )}
          </div>
        </div>
        <Address location={propertyDetail.location} />
        <div>
          <p className={'text-sm'}>{propertyDetail.about.shortDescription}</p>
        </div>

        <div className={'mt-4 grid grid-cols-3 gap-2'}>
          {propertyDetail.availableUnits && (
            <Button asChild>
              <Link
                href={propertyDetail.contact.leaseOnlineUrl}
                target='_blank'
              >
                Apply Online
              </Link>
            </Button>
          )}
          <Button
            asChild
            variant={'secondary'}
          >
            <Link href={`mailto:${propertyDetail.contact.email}`}>Email</Link>
          </Button>
          <Button
            asChild
            variant={'secondary'}
          >
            <Link
              href={`https://greystar.com/${propertyDetail.location.urlSlug}/p_${propertyDetail.id}`}
              target='_blank'
            >
              More Info
            </Link>
          </Button>
        </div>

        {propertyDetail.floorplans && (
          <div className={'mt-4'}>
            <h3 className={'mb-2 text-xl font-semibold'}>Floor Plans</h3>
            <div
              className={
                'scrollbar scrollbar-track-transparent scrollbar-thumb-transparent hover:scrollbar-thumb-[#0077d4] flex h-[400px] flex-col gap-2 overflow-y-auto transition-all duration-100'
              }
            >
              {propertyDetail.floorplans?.map((floorplan, i) => {
                const unit = propertyDetail.availableUnits.find(
                  (unit) => unit.floorPlanId === floorplan.id
                );

                if (!unit?.area) return null;

                return (
                  <div
                    key={`${floorplan.id}-${i}`}
                    className={'rounded-lg border border-gray-200 p-2'}
                  >
                    <h4 className={'text-sm font-bold'}>{floorplan.label}</h4>
                    <p className={'text-sm'}>{unit?.area} sq. ft.</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
