import { useEffect } from "react";

/**
 * Marks the section currently under the reading position.
 *
 * The heading structure already tells a screen reader where it is; this keeps
 * the nav honest for everyone else too: aria-current on the matching link, and
 * a data attribute the stylesheet keys off, so all six nav variants get the
 * same state without each one re-implementing it.
 */
export function useActiveSection(ids) {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.28;
      let active = null;

      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      });

      if (active && active !== "top") {
        root.dataset.activeSection = active;
      } else {
        delete root.dataset.activeSection;
      }

      document
        .querySelectorAll('header a[href^="#"], nav a[href^="#"]')
        .forEach((link) => {
          if (link.getAttribute("href") === `#${active}`) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);
}
