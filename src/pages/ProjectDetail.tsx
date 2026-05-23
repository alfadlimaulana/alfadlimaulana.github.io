import "@splidejs/react-splide/css";
import Hero from "../components/project/Hero";
import { Description } from "../components/project/Description";
import { useParams } from "react-router-dom";
import { Skeleton } from "../components/ui/skeleton";
import { useGetProject } from "../hooks/useProjects";

const ProjectDetail = () => {
  const params = useParams();
  const { data: project, isLoading } = useGetProject(params.id);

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
    <div className="container flex flex-col justify-center min-h-screen gap-4 py-8 sm:pt-24">
      <Hero images={project?.images as string[]} />
      <Description {...project} />
    </div>
  );
};

export default ProjectDetail;
