import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Github, X, ArrowUpRight } from "./Icons";
import { projectShape } from "../sections/propTypes";

function slideSrc(item) {
  return typeof item === "string" ? item : item?.src;
}

function slideCaption(item) {
  return typeof item === "string" ? "" : item?.caption || "";
}

export default function ProjectModal({ project, onClose }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slides = useMemo(() => {
    if (!project) return [];
    const rest = project.gallery?.length ? project.gallery : [project.image];
    return [
      { src: project.image, type: "overview" },
      ...rest.map((item) => ({ src: slideSrc(item), caption: slideCaption(item), type: "shot" })),
    ];
  }, [project]);

  useEffect(() => {
    if (!project) return;
    setIndex(0);
    setDirection(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    const previousOverflow = document.body.style.overflow;
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose, slides.length]);

  if (!project) return null;

  const next = () => {
    setDirection(1);
    setIndex((i) => (i + 1) % slides.length);
  };

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  };

  const slide = slides[index];
  const isOverview = slide.type === "overview";

  const swipeProps = {
    onDragEnd: (_, info) => {
      if (info.offset.x > 60) prev();
      else if (info.offset.x < -60) next();
    },
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
  };

  return createPortal(
    <AnimatePresence>
      <motion.div
        key="overlay"
        className="fixed inset-0 z-[200] flex items-stretch justify-center bg-night/50 p-0 backdrop-blur-xl md:items-center md:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          key="panel"
          className="relative grid h-screen h-[100dvh] w-full grid-rows-[minmax(0,2fr)_minmax(0,3fr)] overflow-hidden bg-panel shadow-2xl md:h-[85vh] md:max-h-[900px] md:w-[98vw] md:max-w-[1600px] md:grid-cols-[1.75fr_minmax(300px,1fr)] md:grid-rows-1 md:border md:border-line"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative min-h-0 overflow-hidden bg-night">
            <button
              onClick={onClose}
              className="focus-ring absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-line bg-panel/90 text-dim transition-colors hover:border-dim hover:text-fg md:hidden"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.img
                key={index}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                {...swipeProps}
                src={slide.src}
                alt={`${project.title} screenshot ${index + 1}`}
                className="absolute inset-0 h-full w-full object-contain"
              />
            </AnimatePresence>

            {slides.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="focus-ring absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-line bg-panel/90 text-fg transition-colors hover:border-dim"
                  aria-label="Previous image"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  className="focus-ring absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-line bg-panel/90 text-fg transition-colors hover:border-dim"
                  aria-label="Next image"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>

          <div className="flex min-h-0 flex-col border-t border-line md:border-l md:border-t-0">
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 md:px-6 md:py-5">
              <div>
                <h2 className="text-lg leading-tight text-fg md:text-xl">
                  {project.title}
                </h2>
                <p className="font-mono text-[12px] text-faint">{project.kind}</p>
              </div>
              <button
                onClick={onClose}
                className="focus-ring hidden h-9 w-9 shrink-0 items-center justify-center border border-line text-dim transition-colors hover:border-dim hover:text-fg md:inline-flex"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 md:px-6 md:py-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  className="min-h-0"
                  initial={{ opacity: 0, x: direction > 0 ? 12 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -12 : 12 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="font-mono text-[11px] text-accent">
                    {isOverview ? "01 / Overview" : `${String(index + 1).padStart(2, "0")} / ${slide.caption || "Screenshot"}`}
                  </p>

                  {isOverview ? (
                    <>
                      <p className="mt-2 text-[15px] leading-relaxed text-dim">
                        {project.summary}
                      </p>
                      {project.highlights?.length ? (
                        <ul className="mt-4 space-y-2">
                          {project.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 text-[13px] text-dim"
                            >
                              <span className="text-accent">-</span>
                              {h}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </>
                  ) : (
                    <p className="mt-2 text-[15px] leading-relaxed text-dim">
                      {slide.caption}
                    </p>
                  )}

                  <p className="mt-5 font-mono text-[12px] leading-relaxed text-faint">
                    {project.stack.join(" / ")}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="border-t border-line px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 md:px-6 md:pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="focus-ring inline-flex items-center gap-1.5 border border-line px-3 py-2 font-mono text-[12px] text-dim transition-colors hover:border-dim hover:text-fg"
                >
                  <Github className="h-3.5 w-3.5" />
                  Code
                </a>
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="focus-ring inline-flex items-center gap-1.5 border border-line px-3 py-2 font-mono text-[12px] text-dim transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    Live
                  </a>
                ) : null}
              </div>

              {slides.length > 1 && (
                <div className="mt-3 flex gap-2">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setDirection(i > index ? 1 : -1);
                        setIndex(i);
                      }}
                      className="flex h-6 w-6 items-center justify-center"
                      aria-label={`Go to slide ${i + 1}`}
                    >
                      <span
                        className={`block h-1.5 w-1.5 rounded-full transition-colors ${
                          i === index ? "bg-accent" : "bg-fg/30"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

ProjectModal.propTypes = {
  project: projectShape,
  onClose: PropTypes.func.isRequired,
};
