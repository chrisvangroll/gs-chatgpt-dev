import { useQuery } from '@tanstack/react-query';

import { searchPlacesServer } from '@/actions/places';

export function useSearchPlaces(query: string) {
  const {
    data: queryResults,
    isLoading,
    error
  } = useQuery({
    queryKey: ['search-query'],
    queryFn: async () => {
      const result = await searchPlacesServer(query);
      return result;
    }
  });

  return { queryResults, isLoading, error };
}
