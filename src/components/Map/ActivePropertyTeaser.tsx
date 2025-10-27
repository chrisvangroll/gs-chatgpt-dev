import { formatPrice } from '@/lib/utils';
import { Property } from '@/types/property';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { useMapStore } from './mapStore';

export default function ActivePropertyTeaser({
	property
}: {
	property: Property;
}) {
	const teaserRef = useRef<HTMLDivElement>(null);
	const { setActivePropertyId } = useMapStore();

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				teaserRef.current &&
				!teaserRef.current.contains(event.target as Node)
			) {
				setActivePropertyId(null);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [setActivePropertyId]);

	return (
		<div
			className={
				'w-full flex justify-center absolute bottom-0 py-4 z-50 pointer-events-none'
			}
		>
			<div
				ref={teaserRef}
				id={`active-property-teaser-${property.uniqueId}`}
				className={
					'bg-white rounded-xl w-[80%] max-w-[500px] overflow-hidden shadow-lg grid grid-cols-[100px_1fr] items-center h-[100px] starting:translate-y-full transition-transform duration-300 pointer-events-auto'
				}
			>
				<div className={'w-[100px] relative h-full'}>
					<Image
						src={
							`${property.raw.ec_thumbnails?.[0]}?qlt=100&wid=500&fit=constrain` ||
							''
						}
						alt={property.raw.ec_brand || ''}
						fill
						className={'object-cover'}
					/>
				</div>
				<div className={'py-2 px-4'}>
					<h3 className={'font-medium'}>{property.raw.ec_brand}</h3>
					<p className={'text-sm text-gray-500'}>
						{property.raw.available_units} available units
					</p>
					<p className={'text-sm'}>
						Base rent from {formatPrice(property.raw.min_price as number)}
					</p>
				</div>
			</div>
		</div>
	);
}
