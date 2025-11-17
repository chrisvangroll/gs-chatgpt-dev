import { useQuery } from '@tanstack/react-query';

import { getPropertiesServer } from '@/actions/properties';
import { Property } from '@/types/property';

export function useGetProperties({
  numberOfResults = 100,
  aq
}: {
  numberOfResults?: number;
  aq: string;
}) {
  const {
    data: properties,
    isLoading,
    error
  } = useQuery({
    queryKey: ['properties'],
    queryFn: async () => {
      const properties = await getPropertiesServer({
        numberOfResults,
        aq
      });
      return properties;
    }
  });

  return { properties: properties as unknown as Property[], isLoading, error };
}
