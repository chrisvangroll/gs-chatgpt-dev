'use server';

import { coveo } from '@/lib/coveo';

const EARTH_RADIUS_M = 6371008.8;
const MILES_TO_METERS = 1609.344;
const toRad = (d: number) => (d * Math.PI) / 180;

function bboxFromCenter(lat: number, lng: number, radiusM: number) {
  const dLat = (radiusM / EARTH_RADIUS_M) * (180 / Math.PI);
  const dLng = dLat / Math.cos(toRad(lat));

  return {
    minLat: lat - dLat,
    maxLat: lat + dLat,
    minLng: lng - dLng,
    maxLng: lng + dLng
  };
}

export async function getPropertiesServer({
  numberOfResults = 100,
  aq,
  poi,
  radiusMiles = 3
}: {
  numberOfResults?: number;
  aq: string;
  poi?: google.maps.places.PlaceResult;
  radiusMiles?: number;
}) {
  const poiLat = poi?.geometry?.location?.lat;
  const poiLng = poi?.geometry?.location?.lng;
  const radiusM = radiusMiles ? radiusMiles * MILES_TO_METERS : undefined;
  const { minLat, maxLat, minLng, maxLng } = bboxFromCenter(
    // TODO: Fix this later
    // @ts-expect-error - poiLat and poiLng are guaranteed to be defined
    poiLat!,
    poiLng!,
    radiusM!
  );

  const { results } = await coveo.search.query({
    numberOfResults,
    pipeline: 'ChatGPT App',
    childField: '@city_state',
    aq: poi
      ? `@latitude==${minLat}..${maxLat} @longitude==${minLng}..${maxLng}`
      : aq,
    queryFunctions: [
      {
        function: `dist(@latitude, @longitude, ${poiLat}, ${poiLng})`,
        fieldName: 'distance'
      }
    ]
  });

  return results;
}
