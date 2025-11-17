import { useQuery } from '@tanstack/react-query';

import { getNearbyPlacesServer } from '@/actions/places';
import { NearbyRequest } from '@/types';

export function useGetNearbyPlaces({
  latitude,
  longitude,
  radius,
  includedPrimaryTypes
}: NearbyRequest) {
  const {
    data: nearbyResults,
    isLoading,
    error
  } = useQuery({
    queryKey: ['nearby-results'],
    queryFn: async () => {
      const nearbyResults = await getNearbyPlacesServer({
        latitude,
        longitude,
        radius,
        includedPrimaryTypes
      });
      return nearbyResults;
    }
  });

  return {
    nearbyResults: nearbyResults as google.maps.places.Place[],
    isLoading,
    error
  };
}
