import Map from '@/components/Map';
import { getProperties } from '@/components/Map/mapStore';

export default async function PropertyMapPage() {
	const properties = await getProperties({});

	console.log(properties);

	return (
		<div></div>
		// <Map />
	);
}
