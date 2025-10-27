import { formatPrice } from '@/lib/utils';
import { AdvancedMarkerProps } from '@/types';
import { Property } from '@/types/property';
import { InfoWindow } from '@vis.gl/react-google-maps';
import Image from 'next/image';

interface PropertyInfoWindowProps {
	property: Property;
	marker: AdvancedMarkerProps;
}

export default function PropertyInfoWindow({
	property,
	marker
}: PropertyInfoWindowProps) {
	return (
		<InfoWindow
			anchor={marker}
			headerDisabled
			shouldFocus
			className={'max-w-[300px]'}
		>
			<div>
				<div className={'w-full relative h-40'}>
					<Image
						src={property.raw.ec_thumbnails?.[0] || ''}
						alt={property.raw.ec_brand || ''}
						fill
						className={'object-cover'}
					/>
				</div>
				<div className={'p-4'}>
					<h3 className={'text-base font-bold'}>{property.raw.ec_brand}</h3>
					<p className={'text-sm font-medium'}>
						{property.raw.min_base_rent_lease_term} month lease from{' '}
						<span className={'font-semibold text-lg'}>
							{formatPrice(property.raw.ec_price as number)}
						</span>
					</p>
					<p>Base rent from {formatPrice(property.raw.min_price as number)}</p>
				</div>
			</div>
		</InfoWindow>
	);
}
