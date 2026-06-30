import { useMutation } from "@tanstack/react-query";
import { authStore } from "../../../auth/authStore";
import { ME_QUERY } from "./useGetMe";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import authApi from "../../../lib/authApi";

export const useLogin = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (user: { email: string; password: string }) => {
      const res = await authApi.post("/login", user, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return res.data;
    },
    onSuccess: (data) => {
      console.log(data);
      authStore.setToken(data.accessToken);
      queryClient.setQueryData(ME_QUERY, data.user);
      navigate("/admin");
    },
  });

  return {
    login: mutation.mutateAsync,
    error: mutation.error
      ? (mutation.error as any).response?.data?.errors
      : null,
    loading: mutation.isPending,
  };
};
