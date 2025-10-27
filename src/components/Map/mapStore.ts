import { searchProperties } from '@/lib/coveo';
import { Property } from '@/types/property';
import { create } from 'zustand';

interface MapStore {
	properties: Property[];
	activePropertyId: string | null;
	activeProperty: Property | null;
	setProperties: () => Promise<void>;
	setActivePropertyId: (propertyId: string | null) => void;
	setActiveProperty: (property: Property | null) => void;
}

export const useMapStore = create<MapStore>((set) => ({
	properties: [],
	activePropertyId: null,
	activeProperty: null,

	setProperties: async () => {
		const properties = await searchProperties({
			numberOfResults: 200
		});
		set({ properties: properties as Property[] });
	},
	setActivePropertyId: (propertyId: string | null) =>
		set({ activePropertyId: propertyId }),
	setActiveProperty: (property: Property | null) =>
		set({ activeProperty: property })
}));

export const getProperties = async ({
	numberOfResults = 10
}: {
	numberOfResults: number;
}) => {
	return (await searchProperties({ numberOfResults })) as Property[];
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
