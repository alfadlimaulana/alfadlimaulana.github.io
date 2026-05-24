import { useQuery } from "@tanstack/react-query";
import api from "../../../lib/api";
import { TechStack } from "../../../types/project";

export const useGetTechStack = () => {
  return useQuery({
    queryKey: ["tech-stack"],
    queryFn: async () => {
      const res = await api.get("/tech-stack");

      return res.data as TechStack[];
    },
  });
};