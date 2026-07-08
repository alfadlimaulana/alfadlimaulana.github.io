import { TypeAnimation } from "react-type-animation";
import {
  At,
  InstagramLogo,
  LinkedinLogo,
  GithubLogo,
} from "@phosphor-icons/react";

const Hero = () => {
  const sequence = [
    "Computer Science Bachelor",
    1500,
    "Laravel Developer",
    1500,
    "MERN Developer",
    1500,
  ];
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center px-6 pb-16 pt-28 sm:px-10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="lg:max-w-xl">
          <div className="mb-6 flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-yellow"></span>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-brand-white/50">
              Available for freelance work
            </span>
          </div>
          <h1 className="text-[clamp(2.75rem,9vw,6.5rem)] font-black uppercase leading-[0.88] tracking-tighter">
            Alfadli
            <br />
            Siddik
          </h1>
          <h2 className="mt-6 flex items-center text-xl font-light text-brand-white/60 sm:text-2xl">
            <span className="mr-2">A</span>
            <TypeAnimation
              sequence={sequence}
              wrapper="span"
              speed={50}
              className="text-brand-yellow"
              repeat={Infinity}
            />
            <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-brand-yellow"></span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-brand-white/60">
            Bachelor's degree in Computer Science with 2 years of experience in
            the IT industry as a freelance front-end web developer and 10 months
            as iOS Developer. Expertise in developing both web and iOS
            applications. Proficient in Next.js, TypeScript, Laravel, and Swift.
            Skilled at converting designs into fully responsive user interfaces
            and integrating them with APIs for dynamic functionality.
          </p>
          <div className="mt-8 flex gap-3">
            <a
              data-aos="fade-up"
              data-aos-duration="2500"
              href="mailto:alfadlimaulana@gmail.com"
              target="_blank"
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-white/15 text-brand-white/70 transition-all hover:-translate-y-0.5 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <At weight="bold" size={18} />
            </a>
            <a
              data-aos="fade-up"
              data-aos-duration="2500"
              data-aos-delay="400"
              href="https://www.linkedin.com/in/alfadlims/"
              target="_blank"
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-white/15 text-brand-white/70 transition-all hover:-translate-y-0.5 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <LinkedinLogo weight="bold" size={18} />
            </a>
            <a
              data-aos="fade-up"
              data-aos-duration="2500"
              data-aos-delay="800"
              href="https://www.instagram.com/alfadlims/"
              target="_blank"
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-white/15 text-brand-white/70 transition-all hover:-translate-y-0.5 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <InstagramLogo weight="bold" size={18} />
            </a>
            <a
              data-aos="fade-up"
              data-aos-duration="2500"
              data-aos-delay="1200"
              href="https://github.com/alfadlims"
              target="_blank"
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-white/15 text-brand-white/70 transition-all hover:-translate-y-0.5 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <GithubLogo weight="bold" size={18} />
            </a>
          </div>
        </div>

        <div
          data-aos="fade-left"
          data-aos-duration="2500"
          className="relative mx-auto w-full max-w-xs lg:max-w-sm"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-brand-white/10">
            <img
              src="img/alfadli.webp"
              alt=""
              className="h-full w-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-brand-yellow/25 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/70 via-transparent to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
