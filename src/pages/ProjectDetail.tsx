import "@splidejs/react-splide/css";
import Hero from "../components/project/Hero";
import { Description } from "../components/project/Description";
import { Link, useParams } from "react-router-dom";
import { Skeleton } from "../components/ui/skeleton";
import { ImageOff } from "lucide-react";
import { useGetProjectById } from "../hooks/queries/project/useGetProjectById";
import { format } from "date-fns";
import { GithubLogo, Globe } from "@phosphor-icons/react";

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
    <div className="min-h-screen bg-brand-blue px-6 pb-24 pt-24 text-brand-white sm:px-10 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/projects"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-brand-white/50 transition-colors hover:text-brand-yellow"
        >
          ← All Projects
        </Link>

        {project.images && project.images.length > 0 ? (
          <div className="mb-10 overflow-hidden rounded-2xl border border-brand-white/10">
            <Hero images={project.images} />
          </div>
        ) : (
          <div className="mb-10 flex h-[422px] w-full items-center justify-center rounded-2xl border border-brand-white/10 bg-brand-grey/60">
            <ImageOff className="text-brand-white/40" size={40} />
          </div>
        )}

        <Description project={project} />
      </div>
    </div>
  );
};

export default ProjectDetail;
