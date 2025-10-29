import { Location } from '@/types/general';

export default function Address({ location }: { location: Location }) {
  return (
    <div className={'flex flex-wrap gap-1'}>
      <p>{location.address},</p>
      <p>
        {location.city}, {location.state} {location.postalCode}
      </p>
    </div>
  );
}
