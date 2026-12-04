import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Document, Menu } from "../../ui/Icons";
import { navItemShape, profileShape } from "../propTypes";
import MobileMenu from "./MobileMenu";

export default function NavBanner({ nav, profile, resumeHref }) {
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
      className={`fixed left-0 right-0 top-0 z-40 border-b border-line transition-colors duration-300 ${
        scrolled ? "bg-night/95 " : "bg-night"
      }`}
      data-build="nav"
    >
      <div className="shell">
        <div className="flex h-[68px] items-center justify-between border-x border-line px-5">
          <a href="#top" aria-label="Latrell Marable — home" className="focus-ring flex items-center gap-3">
            <img src="/LM.svg" alt="" className="h-6 w-auto" />
            <span className="hidden font-mono text-[12px]   text-faint sm:inline">
              {profile.name}
            </span>
          </a>

          <div className="hidden items-center divide-x divide-line md:flex">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="focus-ring px-5 py-2 font-mono text-[12px]   text-faint transition-colors hover:text-fg"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href={resumeHref}
            className="focus-ring hidden items-center gap-2 font-mono text-[12px]   text-dim transition-colors hover:text-fg md:inline-flex"
          >
            <Document className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            onClick={() => setOpen(true)}
            className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center p-2 text-faint md:hidden"
            aria-label="Open menu"
          >
            <Menu />
          </button>
        </div>
      </div>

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

NavBanner.propTypes = {
  nav: PropTypes.arrayOf(navItemShape).isRequired,
  profile: profileShape.isRequired,
  resumeHref: PropTypes.string.isRequired,
};
