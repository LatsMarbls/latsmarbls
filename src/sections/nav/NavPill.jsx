import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Document, Menu } from "../../ui/Icons";
import { navItemShape, profileShape } from "../propTypes";
import MobileMenu from "./MobileMenu";

export default function NavPill({ nav, profile, resumeHref }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // pill stays visually the same regardless of scroll
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-4 z-40 px-4" data-build="nav">
      <nav
        className="mx-auto flex h-[52px] max-w-3xl items-center justify-between rounded-[4px] border border-line bg-panel/80 px-2 pl-4 "
        aria-label="Primary"
      >
        <a href="#top" aria-label="Latrell Marable — home" className="focus-ring flex items-center gap-2 rounded-[4px]">
          <img src="/LM.svg" alt="" className="h-5 w-auto" />
          <span className="hidden font-mono text-[12px]   text-faint sm:inline">
            {profile.name}
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="focus-ring rounded-[4px] px-3 py-1.5 font-mono text-[12px]   text-faint transition-colors hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href={resumeHref}
          className="focus-ring hidden items-center gap-1.5 rounded-[4px] inline-flex min-h-[36px] items-center bg-accent px-3 py-1.5 font-mono text-[13px] text-night transition-colors hover:bg-accentdim md:inline-flex"
        >
          <Document className="h-3 w-3" />
          Resume
        </a>

        <button
          onClick={() => setOpen(true)}
          className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] p-2 text-faint md:hidden"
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
        resumeAccent
      />
    </header>
  );
}

NavPill.propTypes = {
  nav: PropTypes.arrayOf(navItemShape).isRequired,
  profile: profileShape.isRequired,
  resumeHref: PropTypes.string.isRequired,
};
