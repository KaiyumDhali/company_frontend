import { useQuery } from "@tanstack/react-query";
import { keyOf } from "@/api";
import { readCache, writeCache } from "@/lib/queryClient";

const EMPTY: never[] = [];

// Same API as before ({ data, loading, error }) but now:
//  - shared cache across all components/pages (Navigation + Home = 1 request)
//  - instant paint from localStorage, silent background refresh
export function useFetch<T>(fetchFn: () => Promise<T[]>) {
  const key = keyOf(fetchFn);

  const query = useQuery<T[]>({
    queryKey: [key],
    queryFn: async () => {
      const result = await fetchFn();
      writeCache(key, result);
      return result;
    },
    initialData: () => readCache<T[]>(key),
    initialDataUpdatedAt: 0, // cached copy is shown instantly, then revalidated
  });

  return {
    data: (query.data ?? EMPTY) as T[],
    loading: query.isLoading,
    error: query.isError ? "Failed to fetch data" : null,
  };
}
