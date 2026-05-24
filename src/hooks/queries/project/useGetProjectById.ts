import { useQuery } from "@tanstack/react-query";
import api from "../../../lib/api";
import { Project } from "../../../types/project";

export const useGetProjectById = (id: string | undefined) => {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: async () => {
      if (!id) return undefined;

      const res = await api.get(`/projects/${id}`);
      return res.data as Project;
    },
    enabled: !!id,
  });
};
