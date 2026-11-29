import PropTypes from "prop-types";
import Reveal from "../../ui/Reveal";
import { Section } from "../../ui/Section";
import { practiceShape, sectionMetaShape } from "../propTypes";

export default function PracticeStack({ practices, meta }) {
  return (
    <Section id="practice" index={meta.index} label={meta.label} title={meta.title} description={meta.description}>
      <div className="border border-line">
        {practices.map((item, i) => (
          <Reveal
            key={item.title}
            delay={Math.min(i, 3) * 50}
            className="border-b border-linesoft p-5 last:border-b-0"
          >
            <div className="flex items-baseline gap-4">
              <span className="w-12 shrink-0 font-mono text-[12px] leading-none text-faint">
                {meta.index}.{String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h3 className="text-[17px] leading-snug tracking-tight text-fg">{item.title}</h3>
                <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-dim">{item.body}</p>
                <p className="mt-3 text-[12px] leading-relaxed text-faint">{item.evidence}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

    </Section>
  );
}

PracticeStack.propTypes = {
  practices: PropTypes.arrayOf(practiceShape).isRequired,
  meta: sectionMetaShape.isRequired,
};
