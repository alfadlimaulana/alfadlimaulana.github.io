import { HashLink } from "react-router-hash-link";

function Footer() {
  return (
    <footer className="border-t border-brand-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-10 text-center sm:flex-row sm:px-10 sm:text-left">
        <p className="text-xs uppercase tracking-[0.2em] text-brand-white/40">
          © 2023 Alfadli Maulana Siddik
        </p>
        <HashLink
          to="/#hero"
          className="text-xs uppercase tracking-[0.2em] text-brand-white/40 hover:text-brand-yellow"
        >
          Back to top ↑
        </HashLink>
      </div>
    </footer>
  );
}

export default Footer;
