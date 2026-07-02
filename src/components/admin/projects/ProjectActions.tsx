import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Project } from "../../../types/project";
import api from "../../../lib/api";
import { Link } from "react-router-dom";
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

export default function ProjectActions({ project }: { project: Project }) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await api.delete(`/projects/${id}`);

      return res.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });

  const handleDelete = () => {
    deleteMutation.mutate(project.id);
  };

  return (
    <div className="flex gap-2">
      <Link to={`./edit/${project.id}`}>Edit</Link>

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
