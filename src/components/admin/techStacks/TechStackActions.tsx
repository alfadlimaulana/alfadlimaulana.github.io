import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TechStack } from "../../../types/project";
import api from "../../../lib/api";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../ui/alert-dialog";
import { AddTechStackModal } from "./AddTechStackModal";

export default function TechStackActions({
  techStack,
}: {
  techStack: TechStack;
}) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await api.delete(`/tech-stack/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tech-stack"],
      });
    },
  });

  const handleDelete = () => {
    deleteMutation.mutate(techStack.id);
  };

  return (
    <div className="flex gap-2">
      <AddTechStackModal techStack={techStack} />

      <AlertDialog>
        <AlertDialogTrigger>
          <span className="text-red-300">Delete</span>
        </AlertDialogTrigger>

        <AlertDialogContent className="bg-brand-blue">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>

            <AlertDialogDescription className="text-gray-300">
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>

            <AlertDialogAction onClick={handleDelete}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
