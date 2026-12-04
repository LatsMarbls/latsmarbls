import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { ArrowUpRight, Close, Document } from "../../ui/Icons";
import { navItemShape, profileShape } from "../propTypes";

export default function MobileMenu({ open, onClose, nav, profile, resumeHref, resumeAccent = false }) {
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event) => {
      if (event.key === "Escape") onCloseRef.current();
    };

    const onResize = () => {
      if (window.innerWidth >= 768) onCloseRef.current();
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    closeRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex min-h-screen min-h-[100dvh] flex-col overflow-hidden bg-night pt-[env(safe-area-inset-top)] text-fg md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(217,123,80,0.14),transparent_38%)]"
      />

      <div className="relative flex h-[68px] shrink-0 items-center justify-between border-b border-line px-5">
        <a
          href="#top"
          onClick={onClose}
          aria-label="Latrell Marable — home"
          className="focus-ring flex items-center gap-3"
        >
          <img src="/LM.svg" alt="" className="h-6 w-auto" />
          <span className="font-mono text-[12px] text-faint">{profile.name}</span>
        </a>
        <button
          ref={closeRef}
          onClick={onClose}
          className="focus-ring inline-flex min-h-[44px] min-w-[44px] items-center justify-center p-2 text-faint transition-colors hover:text-fg"
          aria-label="Close menu"
        >
          <Close />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <nav className="flex flex-col" aria-label="Mobile">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={onClose}
              className="group flex items-center justify-between gap-4 border-b border-line py-5"
            >
              <span className="flex items-baseline gap-4">
                <span className="w-6 shrink-0 font-mono text-[12px] text-accent/70">{item.index}</span>
                <span className="text-[26px] leading-none tracking-[-0.03em] text-fg transition-colors group-hover:text-accent">
                  {item.label}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          ))}
        </nav>

        <div className="mt-auto pt-8">
          <a
            href={resumeHref}
            className={`focus-ring flex min-h-[52px] w-full items-center justify-center gap-2 px-4 font-mono text-[13px] transition-colors ${
              resumeAccent
                ? "bg-accent text-night hover:bg-accentdim"
                : "border border-line text-dim hover:border-dim hover:text-fg"
            }`}
          >
            <Document className="h-4 w-4" />
            Resume
          </a>
          <p className="mt-5 text-center font-mono text-[12px] leading-relaxed text-faint">
            {profile.availability}
          </p>
        </div>
      </div>
    </div>
  );
}

MobileMenu.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  nav: PropTypes.arrayOf(navItemShape).isRequired,
  profile: profileShape.isRequired,
  resumeHref: PropTypes.string.isRequired,
  resumeAccent: PropTypes.bool,
};
