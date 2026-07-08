import { At, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react";

const Cta = () => {
  return (
    <section id="cta" className="bg-brand-yellow py-24 text-brand-blue">
      <div className="mx-auto max-w-3xl px-6 text-center sm:px-10">
        <span className="mb-4 block text-xs font-medium uppercase tracking-[0.25em] text-brand-blue/60">
          Get In Touch — 05
        </span>
        <h2 className="mb-4 text-4xl font-black uppercase tracking-tight sm:text-6xl">
          Let's Build Something
        </h2>
        <p className="mb-10 text-brand-blue/70 xl:text-lg">
          Contact me via one of these platforms
        </p>
        <div className="flex justify-center gap-3">
          <a
            data-aos="fade-up"
            data-aos-duration="2500"
            data-aos-delay="400"
            href="mailto:alfadlimaulana@gmail.com"
            target="_blank"
            className="grid h-14 w-14 place-items-center rounded-full border border-brand-blue/30 text-brand-blue transition-all hover:bg-brand-blue hover:text-brand-yellow"
          >
            <At weight="bold" size={20} />
          </a>
          <a
            data-aos="fade-up"
            data-aos-duration="2500"
            data-aos-delay="800"
            href="https://www.linkedin.com/in/alfadlims/"
            target="_blank"
            className="grid h-14 w-14 place-items-center rounded-full border border-brand-blue/30 text-brand-blue transition-all hover:bg-brand-blue hover:text-brand-yellow"
          >
            <LinkedinLogo weight="bold" size={20} />
          </a>
          <a
            data-aos="fade-up"
            data-aos-duration="2500"
            data-aos-delay="1200"
            href="https://www.instagram.com/alfadlims/"
            target="_blank"
            className="grid h-14 w-14 place-items-center rounded-full border border-brand-blue/30 text-brand-blue transition-all hover:bg-brand-blue hover:text-brand-yellow"
          >
            <InstagramLogo weight="bold" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Cta;
