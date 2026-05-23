import { Globe, GithubLogo } from "@phosphor-icons/react";
import { Project } from "../../types/project";
import { format } from "date-fns";

export const Description = (props: Project) => {
  return (
    <div>
      <section className="flex gap-4 max-sm:flex-col sm:items-center sm:justify-between">
        <div>
          <span>
            {format(new Date(props.startDate), "MMM yyyy")} -{" "}
            {props.endDate
              ? format(new Date(props.endDate), "MMM yyyy")
              : "Present"}
          </span>
          <h1 className="text-4xl md:text-5xl text-brand-yellow md:mb-1">
            {props.title}
          </h1>
          <h2 className="text-xl font-light md:text-2xl">{props.position}</h2>
        </div>
        <div className="flex gap-2">
          {props.sourceCode && (
            <a
              data-aos="fade-up"
              data-aos-duration="2500"
              href={props.sourceCode}
              target="_blank"
              className="sosmed md:!w-14"
            >
              <GithubLogo weight="bold" className="!text-2xl sosmed-icon" />
            </a>
          )}
          {props.liveUrl && (
            <a
              data-aos="fade-left"
              data-aos-duration="2500"
              data-aos-delay={props.sourceCode ? "400" : "0"}
              href={props.liveUrl}
              target="_blank"
              className="sosmed md:!w-14"
            >
              <Globe weight="bold" className="!text-2xl sosmed-icon" />
            </a>
          )}
        </div>
      </section>
      <hr className="my-4 block w-full h-[2px] border-0 bg-brand-yellow" />
      <section id="description">
        <p>{props.desc}</p>
        <div className="mt-4">
          <h2 className="text-2xl">Job Description</h2>
          <ul className="px-4 list-disc list-outside">
            {props.jobDescs?.map((item, index) => {
              return <li key={index}>{item}</li>;
            })}
          </ul>
        </div>
        <div className="mt-4">
          <h2 className="mb-1 text-2xl">Tech Stack</h2>
          <div className="flex gap-2">
            {props.techStacks?.map((item, index) => {
              return (
                <a
                  data-aos="fade-up"
                  data-aos-duration="2500"
                  data-aos-delay={index * 400}
                  key={index}
                  className="grid w-16 aspect-square p-2 border rounded-md place-items-center bg-brand-grey border-brand-yellow"
                >
                  {item.image ? (
                    <img src={item.image} className="max-w-[40px]" />
                  ) : (
                    <span className="text-xs line-clamp-2 text-center">
                      {item.name}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
