import { useCallback, useEffect, useState } from "react";
import { DesignProvider } from "./designs/DesignContext";
import { getDesignLabels, generateSelection, parseQueryOverride } from "./designs/selection";
import GeneratedPage from "./ui/GeneratedPage";
import {
  AI_CACHE_KEY,
  contentHash,
  fetchGeneratedPlan,
  getContentSummary,
  readCachedPlan,
} from "./designs/remoteSelection";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Nav from "./sections/Nav";
import Practice from "./sections/Practice";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Intro from "./ui/Intro";
import SwarmRebuild from "./ui/SwarmRebuild";

const STORAGE_KEY = "lm-build-intro";
const SWARM_KEY = "lm-swarm-ran";

function Page() {
  return (
    <div className="noise relative isolate min-h-screen bg-night">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="guides h-full w-full" />
      </div>
      <div
        aria-hidden="true"
        className="watermark pointer-events-none fixed -right-10 -top-6 h-[58vh] w-[58vh] mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="watermark-name pointer-events-none fixed bottom-8 left-10 h-[12vh] w-[58vh]"
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-line focus:bg-panel focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-fg"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Skills />
        <Practice />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const params =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();

  const forceIntro = params.has("intro");
  const forceBuild = params.has("build");
  const isShuffle = params.get("design") === "shuffle" || params.get("design") === "reset";

  const introDoneInitial =
    forceBuild ||
    (!forceIntro && typeof window !== "undefined" && window.sessionStorage.getItem(STORAGE_KEY) === "1");

  const [introDone, setIntroDone] = useState(() => introDoneInitial);
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [selection, setSelection] = useState(null);
  const [selectionReady, setSelectionReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [build, setBuild] = useState(forceBuild);
  const [swarmReady, setSwarmReady] = useState(false);
  const [fallbackSelection] = useState(() => generateSelection());

  useEffect(() => {
    let cancelled = false;

    async function loadSelection() {
      const overrides = parseQueryOverride();
      if (overrides) {
        const selected = generateSelection(overrides);
        if (!cancelled) {
          setSelection(selected);
          setSelectionReady(true);
        }
        return;
      }

      const summary = getContentSummary();
      const hash = contentHash(summary);

      if (isShuffle) {
        try {
          localStorage.removeItem(AI_CACHE_KEY);
        } catch {
          // Ignore storage errors.
        }
      } else {
        const cached = readCachedPlan(hash);
        if (cached) {
          if (!cancelled) {
            setGeneratedPlan(cached);
            setSelectionReady(true);
          }
          return;
        }
      }

      const generated = await fetchGeneratedPlan(summary, hash);
      if (!cancelled) {
        if (generated) {
          setGeneratedPlan(generated);
        } else {
          setSelection(generateSelection());
        }
        setSelectionReady(true);
      }
    }

    loadSelection();

    return () => {
      cancelled = true;
    };
  }, [forceIntro, forceBuild, isShuffle]);

  useEffect(() => {
    if (selectionReady && (introDone || forceBuild)) {
      setStarted(true);
      if (forceBuild || (typeof window !== "undefined" && !window.sessionStorage.getItem(SWARM_KEY))) {
        setBuild(true);
      }
    }
  }, [selectionReady, introDone, forceBuild]);

  const handleReveal = useCallback(() => {
    setStarted(true);
    setBuild(true);
  }, []);

  const handleIntroDone = useCallback(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    }
    setIntroDone(true);
  }, []);

  const handleBuildDone = useCallback(() => setBuild(false), []);
  const handleSwarmReady = useCallback(() => setSwarmReady(true), []);

  const selectionLabels = selection ? getDesignLabels(selection) : null;

  return (
    <>
      {started && generatedPlan ? (
        <DesignProvider initialSelection={fallbackSelection}>
          <GeneratedPage plan={generatedPlan} />
        </DesignProvider>
      ) : null}
      {started && !generatedPlan && selection ? (
        <DesignProvider initialSelection={selection}>
          <Page />
        </DesignProvider>
      ) : null}
      {build && started && (
        <SwarmRebuild onDone={handleBuildDone} onReady={handleSwarmReady} />
      )}
      {(!introDone || !selectionReady) && (
        <Intro
          designLabels={selectionLabels || getDesignLabels(fallbackSelection)}
          hold={!swarmReady || !selectionReady}
          onReveal={handleReveal}
          onDone={handleIntroDone}
        />
      )}
    </>
  );
}