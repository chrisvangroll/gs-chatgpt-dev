'use server';

import { milesToMeters } from '@/lib/utils';
import { NearbyRequest } from '@/types';

export async function searchPlacesServer(query: string) {
  const res = await fetch(
    `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
  );
  const data = await res.json();
  return data.results;
}

export async function getNearbyPlacesServer({
  latitude,
  longitude,
  radius,
  includedPrimaryTypes
}: NearbyRequest) {
  const res = await fetch(
    'https://places.googleapis.com/v1/places:searchNearby',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
        'X-Goog-FieldMask': '*'
      },
      body: JSON.stringify({
        includedPrimaryTypes,
        locationRestriction: {
          circle: {
            center: {
              latitude,
              longitude
            },
            radius: milesToMeters(radius)
          }
        }
      })
    }
  );

  const data = await res.json();

  return data.places;
}
