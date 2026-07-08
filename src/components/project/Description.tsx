import { Globe, GithubLogo } from "@phosphor-icons/react";
import { Project } from "../../types/project";
import { format } from "date-fns";

interface DescriptionProps {
  project: Project;
}

export const Description = ({ project }: DescriptionProps) => {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
      <div>
        <span className="mb-3 block font-mono text-xs uppercase tracking-[0.2em] text-brand-yellow/80">
          {format(new Date(project.startDate), "MMM yyyy")} –{" "}
          {project.endDate
            ? format(new Date(project.endDate), "MMM yyyy")
            : "Present"}
        </span>
        <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <h2 className="mt-2 text-xl font-light text-brand-white/60 md:text-2xl">
          {project.position}
        </h2>

        <div className="my-8 h-px w-full bg-brand-white/10"></div>

        <section id="description">
          <p className="leading-relaxed text-brand-white/70">{project.desc}</p>

          {project.jobDescs && project.jobDescs.length > 0 && (
            <div className="mt-10">
              <h3 className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-brand-white/40">
                Job Description
              </h3>
              <ul className="list-disc space-y-1.5 pl-4 text-brand-white/70">
                {project.jobDescs.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="space-y-8 rounded-2xl border border-brand-white/10 p-6">
          {(project.sourceCode || project.liveUrl) && (
            <div>
              <h3 className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-brand-white/40">
                Links
              </h3>
              <div className="flex gap-3">
                {project.sourceCode && (
                  <a
                    data-aos="fade-up"
                    data-aos-duration="2500"
                    href={project.sourceCode}
                    target="_blank"
                    className="grid h-12 w-12 place-items-center rounded-full border border-brand-white/15 text-brand-white/70 transition-all hover:border-brand-yellow hover:text-brand-yellow"
                  >
                    <GithubLogo weight="bold" size={20} />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    data-aos="fade-left"
                    data-aos-duration="2500"
                    data-aos-delay={project.sourceCode ? "400" : "0"}
                    href={project.liveUrl}
                    target="_blank"
                    className="grid h-12 w-12 place-items-center rounded-full border border-brand-white/15 text-brand-white/70 transition-all hover:border-brand-yellow hover:text-brand-yellow"
                  >
                    <Globe weight="bold" size={20} />
                  </a>
                )}
              </div>
            </div>
          )}

          {project.techStacks && project.techStacks.length > 0 && (
            <div>
              <h3 className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-brand-white/40">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStacks.map((item, index) => (
                  <a
                    key={index}
                    data-aos="fade-up"
                    data-aos-duration="2500"
                    data-aos-delay={index * 200}
                    className="grid aspect-square w-14 place-items-center rounded-xl border border-brand-white/10 bg-brand-grey/40 p-2 transition-colors hover:border-brand-yellow/40"
                  >
                    {item.image ? (
                      <img src={item.image} className="max-w-[32px]" />
                    ) : (
                      <span className="line-clamp-2 text-center text-[10px] text-brand-white/70">
                        {item.name}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
