import { useQuery } from "@tanstack/react-query";
import api from "../../../lib/api";
import { Project } from "../../../types/project";

export const useGetProjects = () => {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await api.get("/projects");

      return res.data as Project[];
    },
  });
};