import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { useGetTechStack } from "../hooks/queries/tech-stack/useGetTechStack";

function Tools() {
  const { data: techStack } = useGetTechStack();

  return (
    <section id="tools">
      <div className="container flex gap-4 md:items-center max-md:flex-col">
        <h1 className="text-4xl md:text-5xl md:w-2/5 text-brand-yellow">
          Tools Used
        </h1>
        <div className="md:w-3/5">
          <Splide
            aria-label="My Favorite Images"
            options={{
              type: "loop",
              perPage: 1,
              perMove: 1,
              gap: "12px",
              padding: "20%",
              arrows: false,
              pagination: false,
              autoplay: true,
              interval: 2000,
              mediaQuery: "min",
              breakpoints: {
                640: {
                  perPage: 2,
                  padding: "10%",
                },
                1024: {
                  perPage: 3,
                },
                1280: {
                  perPage: 4,
                  padding: "8%",
                },
              },
            }}
          >
            {techStack?.map((techStack, index) => {
              return (
                <SplideSlide key={index}>
                  <a className="flex justify-center items-center w-40 h-40 p-8 overflow-hidden border rounded-md bg-brand-blue border-brand-yellow">
                    {techStack.image ? (
                      <img
                        src={techStack.image}
                        className="block max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <p>{techStack.name}</p>
                    )}
                  </a>
                </SplideSlide>
              );
            })}
          </Splide>
        </div>
      </div>
    </section>
  );
}

export default Tools;
