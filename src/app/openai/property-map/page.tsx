'use client';

import Map from '@/chatgpt/widgets/propertyMap/components/Map';
import { useGetNearbyPlaces } from '@/data/useGetNearbyPlaces';
import { useGetProperties } from '@/data/useGetProperties';
import { useSearchPlaces } from '@/data/useSearchPlaces';
import { useWidgetProps } from '@/hooks';
import { Property } from '@/types/property';

export default function PropertyMapPage() {
  const properties = useWidgetProps<{
    properties: Property[];
  }>();

  // const { queryResults } = useSearchPlaces('university of virginia');
  // const { properties } = useGetProperties({ aq: '@city=atlanta' });
  // const latitude = queryResults[0]?.geometry?.location.lat;
  // const longitude = queryResults[0]?.geometry?.location.lng;
  // const { nearbyResults } = useGetNearbyPlaces({
  //   latitude,
  //   longitude,
  //   radius: 0.5,
  //   includedPrimaryTypes: ['restaurant']
  // });

  // console.log(queryResults);

  return (
    <div>
      <Map
        // searchQuery={queryResults}
        // nearbyPlaces={nearbyPlaces}
        properties={properties?.properties}
      />
    </div>
  );
}
