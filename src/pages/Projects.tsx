import { ProjectCard } from "../components/SelectedProjects";
import { Skeleton } from "../components/ui/skeleton";
import { useGetProjects } from "../hooks/queries/project/useGetProjects";

function Projects() {
  const { data: projects, isLoading } = useGetProjects();

  return (
    <section className="py-10">
      <div className="container">
        <h1 className="text-5xl text-brand-yellow text-center mb-6">
          My Projects
        </h1>
        <div className="grid gap-8 place-items-center md:grid-cols-2">
          {!isLoading && projects ? (
            projects.map((project, index) => {
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                />
              );
            })
          ) : (
            <>
              <Skeleton className="relative w-full overflow-hidden rounded-md group aspect-video md:max-lg:aspect-square" />
              <Skeleton className="relative w-full overflow-hidden rounded-md group aspect-video md:max-lg:aspect-square" />
              <Skeleton className="relative w-full overflow-hidden rounded-md group aspect-video md:max-lg:aspect-square" />
              <Skeleton className="relative w-full overflow-hidden rounded-md group aspect-video md:max-lg:aspect-square" />
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default Projects;
