import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      networkMode: "offlineFirst",
      staleTime: 1000 * 60 * 5, // Keep data fresh for 5 minutes
    },
    mutations: {
      networkMode: "offlineFirst",
    },
  },
});
