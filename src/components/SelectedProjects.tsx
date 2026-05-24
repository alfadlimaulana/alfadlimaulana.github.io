import { Link } from "react-router-dom";
import { Key, useMemo } from "react";
import { Project } from "../types/project";
import { Skeleton } from "./ui/skeleton";
import { buttonVariants } from "./ui/button";
import { ImageOff } from "lucide-react";
import { useGetProjects } from "../hooks/queries/project/useGetProjects";

interface ProjectCardProps {
  project: Project;
  index: Key;
}

const SelectedProjects = () => {
  const { data: projects, isLoading } = useGetProjects();

  const selectedProjects = useMemo(() => {
    if (!projects) return [];

    return [...projects].sort(() => Math.random() - 0.5).slice(0, 3);
  }, [projects]);

  return (
    <section id="portfolio">
      <div className="container grid gap-4 place-items-center md:grid-cols-2">
        <div className="p-4 justify-self-start">
          <h1 className="mb-2 text-4xl md:text-5xl text-brand-yellow">
            Selected Projects
          </h1>
          <p className="mb-6">
            Here's the top 3 of my projects that I consider the best.
          </p>
          <Link
            to={"/projects"}
            className={buttonVariants({ variant: "default" })}
          >
            More Projects
          </Link>
        </div>
        {!isLoading && selectedProjects.length !== 0 ? (
          selectedProjects.map((project, index) => {
            return (
              <ProjectCard project={project} index={index} key={project.id} />
            );
          })
        ) : (
          <>
            <Skeleton className="relative w-full overflow-hidden rounded-md group aspect-video md:max-lg:aspect-square" />
            <Skeleton className="relative w-full overflow-hidden rounded-md group aspect-video md:max-lg:aspect-square" />
            <Skeleton className="relative w-full overflow-hidden rounded-md group aspect-video md:max-lg:aspect-square" />
          </>
        )}
      </div>
    </section>
  );
};

export const ProjectCard = (props: ProjectCardProps) => {
  const { project, index } = props;
  return (
    <div
      key={index}
      data-aos="zoom-in"
      data-aos-duration="1200"
      className="relative w-full overflow-hidden rounded-md group aspect-video md:max-lg:aspect-square"
    >
      {project.images && project.images.length > 0 ? (
        <img
          src={project.images[0].url}
          className="object-cover w-full aspect-video md:max-lg:aspect-square"
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full bg-brand-grey">
          <ImageOff className="text-brand-white" size={40} />
        </div>
      )}
      <div className="absolute flex flex-col justify-end w-full h-full p-8 transition-all bg-black scale-[1.002] max-md:-translate-y-full md:group-hover:-translate-y-full opacity-80">
        <h2 className="text-xl font-semibold sm:text-3xl md:text-4xl">
          {project.title}
        </h2>
        <Link
          to={`/project/${project.id}`}
          className="font-light text-brand-yellow"
        >
          See More <i className="text-xs fa-solid fa-arrow-right-long"></i>
        </Link>
      </div>
    </div>
  );
};

export default SelectedProjects;
