import "@splidejs/react-splide/css";
import Hero from "../components/project/Hero";
import { Description } from "../components/project/Description";
import { useParams } from "react-router-dom";
import { Skeleton } from "../components/ui/skeleton";
import { ImageOff } from "lucide-react";
import { useGetProjectById } from "../hooks/queries/project/useGetProjectById";

const ProjectDetail = () => {
  const params = useParams();
  const { data: project, isLoading } = useGetProjectById(params.id);

  if (isLoading) {
    return (
      <div className="container flex flex-col justify-center min-h-screen gap-4 py-8 sm:pt-24">
        <Skeleton className="w-full h-[422px] rounded-md group" />
        <Skeleton className="w-full h-20 rounded-md" />
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="container flex flex-col min-h-screen gap-8 py-8 sm:pt-24">
      {project.images && project.images.length > 0 ? (
        <Hero images={project.images} />
      ) : (
        <div className="flex items-center justify-center w-full h-[422px] bg-brand-grey rounded-lg">
          <ImageOff className="text-brand-white" size={40} />
        </div>
      )}
      <Description {...project} />
    </div>
  );
};

export default ProjectDetail;
