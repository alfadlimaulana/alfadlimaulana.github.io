import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { useGetTechStack } from "../hooks/queries/tech-stack/useGetTechStack";

function Tools() {
  const { data: techStack } = useGetTechStack();

  return (
    <section id="tools" className="bg-brand-yellow py-16 text-brand-blue">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Tools Used
          </h2>
          <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-brand-blue/50 sm:block">
            Stack — 03
          </span>
        </div>
        <Splide
          aria-label="My Favorite Images"
          options={{
            type: "loop",
            perPage: 1,
            perMove: 1,
            gap: "12px",
            padding: "0%",
            arrows: false,
            pagination: false,
            autoplay: true,
            interval: 2000,
            mediaQuery: "min",
            breakpoints: {
              640: {
                perPage: 3,
              },
              1024: {
                perPage: 5,
              },
              1280: {
                perPage: 6,
              },
            },
          }}
        >
          {techStack?.map((techStack, index) => {
            return (
              <SplideSlide key={index}>
                <a className="flex h-28 w-28 items-center justify-center rounded-xl border border-brand-blue/15 bg-brand-blue/5 p-6 transition-colors hover:bg-brand-blue/10">
                  {techStack.image ? (
                    <img
                      src={techStack.image}
                      className="block max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <p className="text-sm text-brand-blue/70">
                      {techStack.name}
                    </p>
                  )}
                </a>
              </SplideSlide>
            );
          })}
        </Splide>
      </div>
    </section>
  );
}

export default Tools;
