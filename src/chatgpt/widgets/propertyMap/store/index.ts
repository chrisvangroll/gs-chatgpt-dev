import { create } from 'zustand';

import { getPropertiesServer } from '@/actions/properties';
import { coveo } from '@/lib/coveo';
import { Property } from '@/types/property';
import { PropertyDetail } from '@/types/propertyDetail';

interface MapStore {
  properties: Property[];
  propertyDetail: PropertyDetail | null;
  activePropertyId: string | null;
  activeProperty: Property | null;
  setPropertyDetail: (id: string) => Promise<void>;
  setProperties: () => Promise<void>;
  setActivePropertyId: (propertyId: string | null) => void;
  setActiveProperty: (property: Property | null) => void;
}

export const useMapStore = create<MapStore>((set) => ({
  properties: [],
  propertyDetail: null,
  activePropertyId: null,
  activeProperty: null,

  setPropertyDetail: async (id: string) => {
    const propertyDetail = await fetch(`/api/property-detail?id=${id}`).then(
      (res) => res.json()
    );
    set({ propertyDetail });
  },
  setProperties: async () => {
    const { results: properties } = await coveo.search.query({
      numberOfResults: 100,
      pipeline: 'ChatGPT App',
      childField: '@city_state',
      aq: '@city=atlanta'
    });
    set({ properties: properties as unknown as Property[] });
  },
  setActivePropertyId: (propertyId: string | null) =>
    set({ activePropertyId: propertyId }),
  setActiveProperty: (property: Property | null) =>
    set({ activeProperty: property })
}));

export const getProperties = async ({
  numberOfResults = 10,
  aq
}: {
  numberOfResults?: number;
  aq: string;
}) => {
  const properties = await getPropertiesServer({
    numberOfResults,
    aq
  });
  return properties as unknown as Property[];
};

export const useActivePropertyId = () => {
  return useMapStore((state) => state.activePropertyId);
};
export const useActiveProperty = () => {
  return useMapStore((state) => state.activeProperty);
};

export const setActivePropertyId = (propertyId: string | null) => {
  useMapStore.setState({ activePropertyId: propertyId });
};
export const setActiveProperty = (property: Property | null) => {
  useMapStore.setState({ activeProperty: property });
};
