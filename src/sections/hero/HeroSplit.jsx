import PropTypes from "prop-types";
import { ArrowDown, Document, Mail } from "../../ui/Icons";
import { metaShape, profileShape, responseArtifactShape } from "../propTypes";
import HeroResponsePanel from "./HeroResponsePanel";

export default function HeroSplit({ profile, meta, responseArtifact, resumeHref }) {
  return (
    <section id="top" className="relative overflow-hidden pt-[68px]" data-build="hero">
      <div className="shell relative pb-16 pt-14 md:pb-24 md:pt-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p data-build="eyebrow" className="label flex items-center gap-3">
              <span className="text-accent">01</span>
              <span className="h-px w-6 bg-line" />
              {profile.role}
            </p>

            <h1
              data-build="headline"
              className="mt-7 text-[clamp(2.75rem,8.4vw,5.75rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-fg"
            >
              {profile.first}
              <br />
              <span className="text-fg">{profile.last}</span>
            </h1>

            <p data-build="intro" className="mt-7 max-w-xl text-[15px] leading-relaxed text-dim md:text-base">
              {profile.intro}
            </p>

            <figure className="mt-6 border-l border-accent/50 pl-4">
              <blockquote className="max-w-md font-display text-[15px] leading-snug text-dim">
                &ldquo;{profile.quote}&rdquo;
              </blockquote>
            </figure>

            <p className="mt-4 max-w-xl font-mono text-xs leading-relaxed text-faint">
              Currently at <span className="text-dim">{profile.company}</span>
            </p>

            <div data-build="actions" className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="focus-ring group inline-flex min-h-[42px] items-center gap-2 bg-accent px-4 py-2.5 font-mono text-[13px] text-night transition-colors hover:bg-accentdim"
              >
                <Mail className="h-3.5 w-3.5" />
                Say hello
              </a>
            </div>

            <dl
              data-build="stats"
              className="mt-12 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3"
            >
              {[
                ["Experience", meta.tenure],
                ["Core stack", meta.coreStack],
                ["Education", meta.education],
              ].map(([term, value]) => (
                <div key={term} className="bg-night px-3 py-4">
                  <dt className="label">{term}</dt>
                  <dd className="mt-2 font-mono text-[12px] leading-snug text-fg [text-wrap:balance]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 lg:pt-1">
            <HeroResponsePanel responseArtifact={responseArtifact} />
            <div className="mt-4 border border-line bg-panel/40">
              <div className="border-b border-line px-4 py-2.5">
                <p className="label">Currently shipping</p>
              </div>
              <ul className="divide-y divide-linesoft">
                {[
                  ["Laravel modules across three client projects", "70% features · 20% security · 10% tests"],
                  ["Security review on every feature", "input, permissions, exposure"],
                  ["PHPUnit coverage before release", "tests alongside the feature"],
                ].map(([line, detail]) => (
                  <li key={line} className="px-4 py-3">
                    <p className="text-[13px] leading-snug text-fg">{line}</p>
                    <p className="mt-0.5 font-mono text-[12px] text-faint">{detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <a
          href="#skills"
          className="focus-ring mt-16 inline-flex items-center gap-2 font-mono text-[12px]   text-faint transition-colors hover:text-dim"
        >
          <ArrowDown className="h-3.5 w-3.5" />
          Scroll to the work
        </a>
      </div>
    </section>
  );
}

HeroSplit.propTypes = {
  profile: profileShape.isRequired,
  meta: metaShape.isRequired,
  responseArtifact: responseArtifactShape.isRequired,
  resumeHref: PropTypes.string.isRequired,
};
