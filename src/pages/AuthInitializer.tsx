// src/auth/AuthInitializer.tsx

import { ReactNode, useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { authStore } from "../auth/authStore";
import { ME_QUERY, meQueryOptions } from "../hooks/queries/auth/useGetMe";
import authApi from "../lib/authApi";

interface Props {
  children: ReactNode;
}

export function AuthInitializer({ children }: Props) {
  const queryClient = useQueryClient();

  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const initialize = async () => {
      try {
        // 1. Refresh access token
        const { data } = await authApi.post("/refresh");

        authStore.setToken(data.accessToken);

        // 2. Fetch current user and populate TanStack Query cache
        await queryClient.fetchQuery(meQueryOptions);
      } catch (error) {
        // No valid refresh token or refresh failed
        authStore.clear();

        queryClient.removeQueries({
          queryKey: [ME_QUERY],
        });
      } finally {
        setInitialized(true);
      }
    };

    initialize();
  }, [queryClient]);

  if (!initialized) {
    return null;
  }

  return <>{children}</>;
}
