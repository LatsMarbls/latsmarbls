import { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";

const COMMAND = "build portfolio --for latrell";
const PROMPT = "latrell@portfolio:~/build$";

function useRows(designLabels) {
  return useMemo(() => {
    const base = [
      { label: "content", value: "6 sections · 18 skills" },
      { label: "type", value: "12 / 15 / 17 / 26 / 44" },
      { label: "layout", value: "12-column shell · 1240px" },
      { label: "motion", value: "stagger 60ms · reduced-motion safe" },
      { label: "audit", value: "1 h1 · contrast pass" },
    ];
    if (designLabels) {
      const value = ["nav", "hero", "skills", "practice", "experience", "projects", "contact", "footer"]
        .map((section) => `${section}:${designLabels[section]}`)
        .join(" · ");
      base.push({ label: "design", value });
    }
    return base;
  }, [designLabels]);
}

const STORAGE_KEY = "lm-build-intro";

export default function Intro({ onReveal, onDone, hold = false, designLabels }) {
  const [typed, setTyped] = useState("");
  const [shown, setShown] = useState(0);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const timers = useRef([]);
  const finished = useRef(false);
  const rows = useRows(designLabels);

  const speed = useMemo(() => {
    const value = Number(
      new URLSearchParams(window.location.search).get("slow")
    );
    return Number.isFinite(value) && value > 0 ? value : 1;
  }, []);

  const reduced = useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const clearTimers = () => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  };

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    clearTimers();
    setTyped(COMMAND);
    setShown(rows.length);
    setProgress(100);
    setLeaving(true);
  };

  useEffect(() => {
    window.sessionStorage.setItem(STORAGE_KEY, "1");

    if (reduced) {
      setTyped(COMMAND);
      setShown(rows.length);
      setProgress(100);
      setLeaving(true);
      return;
    }

    const queue = (fn, delay) => {
      timers.current.push(setTimeout(fn, delay));
    };

    let t = 360;

    COMMAND.split("").forEach((_, index) => {
      queue(() => setTyped(COMMAND.slice(0, index + 1)), t);
      t += 20 * speed;
    });

    t += 160 * speed;

    // The bar tracks the work actually shown, so the log and the percentage
    // never contradict each other: rows fill the first 80%, the handoff the last 20%.
    const rowShare = 80 / rows.length;
    rows.forEach((_, index) => {
      queue(() => {
        setShown(index + 1);
        setProgress(Math.round((index + 1) * rowShare));
      }, t);
      t += 150 * speed;
    });

    t += 100 * speed;

    const steps = 6;
    for (let i = 1; i <= steps; i += 1) {
      queue(
        () => setProgress(Math.round(80 + (i / steps) * 20)),
        t + i * 40 * speed
      );
    }

    t += steps * 40 * speed + 240 * speed;
    queue(() => setLeaving(true), t);

    const onKey = (event) => {
      if (event.key === "Escape" || event.key === "Enter") finish();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimers();
      window.removeEventListener("keydown", onKey);
    };
  }, [reduced, onDone, onReveal, speed, rows]);

  useEffect(() => {
    if (!leaving) return;
    onReveal();
  }, [leaving, onReveal]);

  useEffect(() => {
    if (!leaving || hold) return;
    const id = setTimeout(() => onDone(), 700);
    return () => clearTimeout(id);
  }, [leaving, hold, onDone]);

  return (
    <motion.div
      className="scanlines fixed inset-0 z-[100] flex items-center justify-center bg-night px-5"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      animate={leaving && !hold ? { clipPath: "inset(0 0 100% 0)" } : {}}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      onClick={finish}
      aria-hidden="true"
      data-swarm-skip
    >
      <div className="w-full max-w-[640px]">
        <div className="relative overflow-hidden border border-line bg-panel shadow-2xl shadow-black/40">
          <div className="flex items-center justify-between border-b border-line bg-panel2 px-4 py-2.5">
            <span className="font-mono text-[12px] text-dim">{PROMPT}</span>
            <span className="font-mono text-[12px] text-faint">
              {progress >= 100 ? "done" : (
                <>
                  <span className="hidden sm:inline">esc to skip</span>
                  <span className="sm:hidden">tap to skip</span>
                </>
              )}
            </span>
          </div>

          <div className="relative px-5 py-5 font-mono text-[13px] leading-[1.85] sm:px-6">
            <p className="text-fg">
              <span className="text-dim">{PROMPT} </span>
              <span className="text-accent">{typed}</span>
              <span
                className={`ml-0.5 inline-block h-[13px] w-[7px] translate-y-[2px] bg-accent ${
                  typed.length >= COMMAND.length ? "animate-pulse" : ""
                }`}
              />
            </p>

            <div className="mt-4 min-h-[122px] space-y-1.5">
              {rows.slice(0, shown).map((row) => (
                <motion.div
                  key={row.label}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16 }}
                  className="flex flex-wrap items-baseline gap-x-3 gap-y-1"
                >
                  <span className="w-[62px] shrink-0 text-faint">
                    {row.label}
                  </span>
                  <span className="max-w-[calc(100%-74px)] break-words text-dim">
                    {row.value}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-line">
                <div
                  className="h-px bg-accent"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="w-10 text-right text-[12px] tabular-nums text-dim">
                {progress}%
              </span>
            </div>
          </div>
        </div>

        <p className="mt-3 text-center font-mono text-[12px] text-dim">
          {progress < 100 ? "rendering" : "built in 2.6s"}
        </p>
      </div>
    </motion.div>
  );
}

Intro.propTypes = {
  onReveal: PropTypes.func.isRequired,
  onDone: PropTypes.func.isRequired,
  hold: PropTypes.bool,
  designLabels: PropTypes.object,
};
