import {
  At,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const Nav = () => {
  const [navOpen, setnavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { number: "01", label: "About", to: "/#hero" },
    { number: "02", label: "Portfolio", to: "/#portfolio" },
    { number: "03", label: "Track Record", to: "/#experiences" },
    { number: "04", label: "Contact", to: "/#cta" },
  ];

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 sm:px-10 transition-all duration-300 ${isScrolled ? "bg-[#0a192f]/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent"}`}>
        <HashLink to="/#hero" className="text-sm font-bold tracking-tight">
          AS
        </HashLink>
        <button
          onClick={() => setnavOpen(!navOpen)}
          aria-label="Toggle navigation"
          className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-brand-white/70 transition-colors hover:text-brand-yellow"
        >
          {navOpen ? "Close" : "Menu"}
          <span className="relative flex h-3.5 w-5 flex-col justify-between">
            <span
              className={`h-[1.5px] w-full bg-current transition-transform ${navOpen ? "translate-y-[6.5px] rotate-45" : ""}`}
            ></span>
            <span
              className={`h-[1.5px] w-full bg-current transition-opacity ${navOpen ? "opacity-0" : ""}`}
            ></span>
            <span
              className={`h-[1.5px] w-full bg-current transition-transform ${navOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`}
            ></span>
          </span>
        </button>
      </header>

      {/* Full-screen takeover menu */}
      {navOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-between bg-brand-blue px-6 py-24 sm:px-10">
          <nav>
            <ul>
              {navLinks.map((link) => (
                <li
                  key={link.to}
                  className="list-none border-b border-brand-white/10"
                >
                  <HashLink
                    onClick={() => setnavOpen(false)}
                    to={link.to}
                    className="group flex items-baseline gap-4 py-4 text-4xl font-black uppercase tracking-tight text-brand-white/80 transition-colors hover:text-brand-yellow sm:text-6xl"
                  >
                    <span className="font-mono text-sm font-normal normal-case tracking-normal text-brand-yellow/60">
                      {link.number}
                    </span>
                    {link.label}
                  </HashLink>
                </li>
              ))}
              <li className="list-none border-b border-brand-white/10">
                <a
                  target="_blank"
                  href="https://medium.com/@alfadlimaulana"
                  className="group flex items-baseline gap-4 py-4 text-4xl font-black uppercase tracking-tight text-brand-white/80 transition-colors hover:text-brand-yellow sm:text-6xl"
                >
                  <span className="font-mono text-sm font-normal normal-case tracking-normal text-brand-yellow/60">
                    05
                  </span>
                  Blog
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex gap-4">
            <a
              href="mailto:alfadlimaulana@gmail.com"
              target="_blank"
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-white/15 text-brand-white/60 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <At weight="bold" size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/alfadlims/"
              target="_blank"
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-white/15 text-brand-white/60 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <LinkedinLogo weight="bold" size={18} />
            </a>
            <a
              href="https://www.instagram.com/alfadlims/"
              target="_blank"
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-white/15 text-brand-white/60 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <InstagramLogo weight="bold" size={18} />
            </a>
            <a
              href="https://github.com/alfadlims"
              target="_blank"
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-white/15 text-brand-white/60 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <GithubLogo weight="bold" size={18} />
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Nav;
