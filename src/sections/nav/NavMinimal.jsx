import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { Document, Menu } from "../../ui/Icons";
import { navItemShape, profileShape } from "../propTypes";
import MobileMenu from "./MobileMenu";

export default function NavMinimal({ nav, profile, resumeHref }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-night/90 " : "bg-transparent"
      }`}
      data-build="nav"
    >
      <nav className="shell flex h-[68px] items-center justify-between" aria-label="Primary">
        <a href="#top" aria-label="Latrell Marable — home" className="focus-ring">
          <img src="/LM.svg" alt="" className="h-6 w-auto" />
        </a>

        <div className="hidden items-center md:flex">
          <div className="flex items-center border border-line">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="focus-ring px-3 py-2 font-mono text-[12px]   text-faint transition-colors hover:text-fg"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <a
          href={resumeHref}
          className="focus-ring hidden items-center gap-1.5 font-mono text-[12px]   text-dim transition-colors hover:text-fg md:inline-flex"
        >
          <Document className="h-3.5 w-3.5" />
          CV
        </a>

        <button
          onClick={() => setOpen(true)}
          className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center p-2 text-faint md:hidden"
          aria-label="Open menu"
        >
          <Menu />
        </button>
      </nav>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        nav={nav}
        profile={profile}
        resumeHref={resumeHref}
      />
    </header>
  );
}

NavMinimal.propTypes = {
  nav: PropTypes.arrayOf(navItemShape).isRequired,
  profile: profileShape.isRequired,
  resumeHref: PropTypes.string.isRequired,
};
