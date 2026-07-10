import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import data from "./data/experiences.json";

const Experiences = () => {
  return (
    <section id="experiences" className="relative py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="relative mb-14">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-12 -left-1 select-none text-[7rem] font-black leading-none text-brand-yellow/10 sm:text-[9rem]"
          >
            04
          </span>
          <div className="relative">
            <span className="mb-3 block text-xs font-medium uppercase tracking-[0.25em] text-brand-yellow/80">
              Timeline
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Track Record
            </h2>
          </div>
        </div>

        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brand-white/40">
              Work Experience
            </h3>
            <Accordion
              type="single"
              collapsible
              className="w-full border-t border-brand-white/10"
            >
              {data.work.map((work) => {
                return (
                  <AccordionItem
                    data-aos="fade-up"
                    data-aos-duration="2500"
                    value={`item-${work.id}`}
                    className="border-0 border-b border-brand-white/10"
                  >
                    <AccordionTrigger className="py-6 text-start hover:no-underline">
                      <div className="flex w-full flex-col gap-1">
                        <span className="font-mono text-xs text-brand-yellow/70">
                          {work.startDate} - {work.endDate}
                        </span>
                        <h4 className="text-xl font-semibold sm:text-2xl">
                          {work.position}
                        </h4>
                        <a
                          href={work.companyLink}
                          target="_blank"
                          className="font-light text-brand-white/50 hover:text-brand-yellow"
                        >
                          {work.company}
                        </a>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6">
                      <ul className="list-disc space-y-1.5 pl-4 text-brand-white/60">
                        {work.jobDesc.map((desc) => {
                          return <li>{desc}</li>;
                        })}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brand-white/40">
              Education
            </h3>
            <Accordion
              type="single"
              collapsible
              className="w-full border-t border-brand-white/10"
            >
              {data.education.map((edu, index) => {
                return (
                  <AccordionItem
                    key={index}
                    data-aos="fade-up"
                    data-aos-duration="2500"
                    value={`item-${edu.id}`}
                    className="border-0 border-b border-brand-white/10"
                  >
                    <AccordionTrigger className="py-6 text-start hover:no-underline">
                      <div className="flex w-full flex-col gap-1">
                        <span className="font-mono text-xs text-brand-yellow/70">
                          {edu.startDate} - {edu.endDate}
                        </span>
                        <h4 className="text-xl font-semibold sm:text-2xl">
                          {edu.position}
                        </h4>
                        <span className="font-light text-brand-white/50">
                          {edu.company}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6">
                      <ul className="list-disc space-y-1.5 pl-4 text-brand-white/60">
                        {edu.jobDesc.map((desc) => {
                          return <li>{desc}</li>;
                        })}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experiences;
