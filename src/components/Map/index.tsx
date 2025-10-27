'use client';

// import { properties } from '@/app/api/properties/data';
import { useDisplayMode, useRequestDisplayMode, useWidgetProps } from '@/hooks';
import { cn } from '@/lib/utils';
import { Property } from '@/types/property';
import { Map as GoogleMap } from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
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
	const toolOutput = useWidgetProps<{ properties: Property[] }>();
	// const maxHeight = useMaxHeight() ?? undefined;
	const displayMode = useDisplayMode();
	const requestDisplayMode = useRequestDisplayMode();
	const {
		activeProperty,
		activePropertyId,
		setActiveProperty,
		properties,
		setProperties
	} = useMapStore();

	useEffect(() => {
		setProperties();
	}, []);

	useEffect(() => {
		if (activePropertyId) {
			const property = properties.find(
				(property) => property.uniqueId === activePropertyId
			);
			setActiveProperty(property as Property);
		}

		return () => {
			setActiveProperty(null);
		};
	}, [activePropertyId]);

	return (
		<div
			className={cn('min-h-[400px] sm:min-h-[500px]', {
				'max-h-[unset]': displayMode === 'fullscreen'
			})}
		>
			{displayMode !== 'fullscreen' && (
				<button
					aria-label='Enter fullscreen'
					className='fixed top-4 right-4 z-50 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-lg ring-1 ring-slate-900/10 dark:ring-white/10 p-2.5 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer'
					onClick={() => requestDisplayMode('fullscreen')}
				>
					<svg
						className='w-5 h-5'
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
				{activeProperty && <ActivePropertyTeaser property={activeProperty} />}
				<GoogleMap
					className={cn('w-screen h-screen', className)}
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
