import { useNavigate } from "react-router-dom";
import { authStore } from "../../../auth/authStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ME_QUERY } from "./useGetMe";
import authApi from "../../../lib/authApi";

export const useLogout = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async () => {
      await authApi.post("/logout");
    },
    onSuccess: () => {
      authStore.clear();
      queryClient.removeQueries({ queryKey: ME_QUERY });
      navigate("/", { replace: true });
    },
  });

  return {
    logout: mutation.mutateAsync,
    loading: mutation.isPending,
    error: mutation.error,
  };
};
