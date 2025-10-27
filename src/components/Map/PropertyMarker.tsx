'use client';

import { cn, formatPrice, mergeRefs } from '@/lib/utils';
import { Property } from '@/types/property';
import type { Marker } from '@googlemaps/markerclusterer';
import {
	AdvancedMarker,
	useAdvancedMarkerRef
} from '@vis.gl/react-google-maps';
import { useCallback, useMemo } from 'react';
import { useMapStore } from './mapStore';

interface PropertyMarkerProps {
	property: Property;
	onMarkerRef: (marker: Marker | null, key: string) => void;
}

export default function PropertyMarker({
	property,
	onMarkerRef
}: PropertyMarkerProps) {
	const [markerRef, marker] = useAdvancedMarkerRef();
	const { setActivePropertyId, activePropertyId } = useMapStore();

	const handleMarkerRef = useCallback(
		(marker: Marker | null) => {
			onMarkerRef(marker, property.uniqueId);
		},
		[onMarkerRef, property.uniqueId]
	);

	const mergedRef = useMemo(
		() => mergeRefs(markerRef, handleMarkerRef),
		[markerRef, handleMarkerRef]
	);

	return (
		<AdvancedMarker
			ref={mergedRef}
			position={{
				lat: property.raw.latitude,
				lng: property.raw.longitude
			}}
			title={property.raw.ec_brand}
		>
			<div
				className={cn(
					'bg-[#0077d4] text-[11px] text-white border border-black rounded-xl py-1 px-2 hover:bg-[#0a2245] cursor-pointer transition-colors duration-200 shadow-lg',
					{
						'bg-[#0a2245]': activePropertyId === property.uniqueId
					}
				)}
				onClick={() => setActivePropertyId(property.uniqueId)}
			>
				{formatPrice(property.raw.ec_price as number)}
			</div>
		</AdvancedMarker>
	);
}
