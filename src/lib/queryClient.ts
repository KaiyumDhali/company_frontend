import { QueryClient } from "@tanstack/react-query";
import { ALL_KEYS, HOME_KEYS, getAbouts, getEmployees, getHomeBundle, getProjects } from "@/api";

// Everything stays "fresh" for 5 min, and is kept 24h. Data is also mirrored
// in localStorage so a repeat visit paints instantly (no spinner) and refreshes silently.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 24 * 60 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const LS_PREFIX = "nrb:q:";

export const readCache = <T,>(key: string): T | undefined => {
  try {
    const raw = localStorage.getItem(LS_PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : undefined;
  } catch {
    return undefined;
  }
};

export const writeCache = (key: string, data: unknown) => {
  try {
    localStorage.setItem(LS_PREFIX + key, JSON.stringify(data));
  } catch {
    /* storage full / disabled - ignore */
  }
};

const seed = (key: string, data: unknown[]) => {
  queryClient.setQueryData([key], data);
  writeCache(key, data);
};

/** Start loading all data the moment the JS boots - before React even renders. */
export const prefetchAll = async () => {
  // Show cached data immediately
  [...HOME_KEYS, ...ALL_KEYS].forEach((k) => {
    const cached = readCache<unknown[]>(k);
    if (cached && !queryClient.getQueryData([k])) queryClient.setQueryData([k], cached, { updatedAt: 0 });
  });

  try {
    const bundle = await getHomeBundle(); // 1 request instead of 7
    HOME_KEYS.forEach((k) => bundle[k] && seed(k, bundle[k]));
  } catch (e) {
    console.error("home bundle failed", e);
  }
};

/** Warm the remaining pages in idle time so navigation is instant. */
export const prefetchRest = async () => {
  const jobs: [string, () => Promise<unknown[]>][] = [
    ["aboutss", getAbouts],
    ["employees", getEmployees],
    ["projects", getProjects],
  ];
  await Promise.allSettled(
    jobs.map(([k, fn]) =>
      queryClient.prefetchQuery({
        queryKey: [k],
        queryFn: async () => {
          const d = await fn();
          writeCache(k, d);
          return d;
        },
      })
    )
  );
};
