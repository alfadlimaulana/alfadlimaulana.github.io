import { queryOptions, useQuery } from "@tanstack/react-query";
import api from "../../../lib/api";

export const ME_QUERY = ["me"];

export const meQueryOptions = queryOptions({
  queryKey: ME_QUERY,
  queryFn: async () => {
    const res = await api.get("/auth/me");
    return res.data;
  },
});

export const useGetMe = () => {
  const meQuery = useQuery(meQueryOptions);

  return meQuery;
};
