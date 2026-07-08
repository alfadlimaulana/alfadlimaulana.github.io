import { Link } from "react-router-dom";
import { useMemo, useRef } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { Project } from "../types/project";
import { Skeleton } from "./ui/skeleton";
import { buttonVariants } from "./ui/button";
import { ImageOff } from "lucide-react";
import { useGetProjects } from "../hooks/queries/project/useGetProjects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const SelectedProjects = () => {
  const { data: projects, isLoading } = useGetProjects();

  const selectedProjects = useMemo(() => {
    if (!projects) return [];

    return [...projects].sort(() => Math.random() - 0.5).slice(0, 3);
  }, [projects]);

  const splideRef = useRef<Splide>(null);

  const scrollProjects = (direction: number) => {
    splideRef.current?.splide?.go(direction > 0 ? ">" : "<");
  };

  return (
    <section id="portfolio" className="relative py-16">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="relative mb-10">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-12 -left-1 select-none text-[7rem] font-black leading-none text-brand-yellow/10 sm:text-[9rem]"
          >
            02
          </span>
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mb-3 block text-xs font-medium uppercase tracking-[0.25em] text-brand-yellow/80">
                Selected Work
              </span>
              <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
                Projects
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to={"/projects"}
                className={buttonVariants({ variant: "default" })}
              >
                More Projects
              </Link>
              <div className="hidden gap-2 sm:flex">
                <button
                  onClick={() => scrollProjects(-1)}
                  aria-label="Scroll projects left"
                  className="grid h-10 w-10 place-items-center rounded-full border border-brand-white/15 text-brand-white/60 transition-colors hover:border-brand-yellow hover:text-brand-yellow"
                >
                  ‹
                </button>
                <button
                  onClick={() => scrollProjects(1)}
                  aria-label="Scroll projects right"
                  className="grid h-10 w-10 place-items-center rounded-full border border-brand-white/15 text-brand-white/60 transition-colors hover:border-brand-yellow hover:text-brand-yellow"
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>

        {!isLoading && selectedProjects.length !== 0 ? (
          <Splide
            ref={splideRef}
            aria-label="Selected Projects"
            hasTrack={true}
            options={{
              type: "slide",
              perPage: 1,
              perMove: 1,
              gap: "1.5rem",
              padding: "9%",
              arrows: false,
              pagination: false,
              drag: true,
              mediaQuery: "min",
              breakpoints: {
                640: { perPage: 2, padding: "0%" },
                1024: { perPage: 3, padding: "0%" },
              },
            }}
            className="pb-4"
          >
            {selectedProjects.map((project, index) => (
              <SplideSlide key={project.id ?? index}>
                <ProjectCard project={project} index={index} />
              </SplideSlide>
            ))}
          </Splide>
        ) : (
          <div className="flex gap-6 overflow-hidden">
            <Skeleton className="aspect-[4/3] w-[55%] flex-none rounded-2xl" />
            <Skeleton className="aspect-[4/3] w-[55%] flex-none rounded-2xl" />
            <Skeleton className="aspect-[4/3] w-[55%] flex-none rounded-2xl" />
          </div>
        )}
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-brand-white/30 sm:hidden">
          Drag to explore →
        </p>
      </div>
    </section>
  );
};

export const ProjectCard = (props: ProjectCardProps) => {
  const { project, index } = props;
  return (
    <div
      data-aos="zoom-in"
      data-aos-duration="1200"
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-brand-white/10"
    >
      {project.images && project.images.length > 0 ? (
        <img
          src={project.images[0].url}
          className="h-full w-full object-cover grayscale-[60%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-brand-grey/60">
          <ImageOff className="text-brand-white/40" size={32} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/10 to-transparent" />
      <span className="absolute left-6 top-6 font-mono text-xs text-brand-white/50">
        0{index + 1}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <Link
          to={`/project/${project.id}`}
          className="mt-1 inline-flex items-center gap-1 text-sm font-light text-brand-yellow opacity-0 transition-opacity group-hover:opacity-100"
        >
          See More <i className="text-xs fa-solid fa-arrow-right-long"></i>
        </Link>
      </div>
    </div>
  );
};

export default SelectedProjects;
