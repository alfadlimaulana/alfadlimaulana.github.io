import { ProjectCard } from "../components/SelectedProjects";
import { Skeleton } from "../components/ui/skeleton";
import { useGetProjects } from "../hooks/queries/project/useGetProjects";

function Projects() {
  const { data: projects, isLoading } = useGetProjects();

  return (
    <section className="min-h-screen bg-brand-blue px-6 pb-24 pt-28 text-brand-white sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-14">
          <span
            aria-hidden
            className="pointer-events-none absolute -left-1 -top-14 select-none text-[7rem] font-black leading-none text-brand-yellow/10 sm:text-[9rem]"
          >
            {!isLoading && projects
              ? String(projects.length).padStart(2, "0")
              : "—"}
          </span>
          <div className="relative">
            <span className="mb-3 block text-xs font-medium uppercase tracking-[0.25em] text-brand-yellow/80">
              Full Archive
            </span>
            <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
              All Projects
            </h1>
            <p className="mt-4 max-w-md text-brand-white/60">
              Every project I've shipped or contributed to, from freelance web
              builds to iOS apps.
            </p>
          </div>
        </div>

        {!isLoading && projects && projects.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project, index) => {
              return <ProjectCard project={project} index={index} />;
            })}
          </div>
        ) : !isLoading && projects && projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-brand-white/15 py-24 text-center">
            <p className="text-brand-white/50">No projects to show yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="aspect-[4/3] w-full overflow-hidden rounded-2xl" />
            <Skeleton className="aspect-[4/3] w-full overflow-hidden rounded-2xl" />
            <Skeleton className="aspect-[4/3] w-full overflow-hidden rounded-2xl" />
            <Skeleton className="aspect-[4/3] w-full overflow-hidden rounded-2xl" />
            <Skeleton className="aspect-[4/3] w-full overflow-hidden rounded-2xl" />
            <Skeleton className="aspect-[4/3] w-full overflow-hidden rounded-2xl" />
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
