import PropTypes from "prop-types";
import { projects } from "../content/projects";
import { skillGroups } from "../content/skills";
import { experience } from "../content/history";
import Nav from "../sections/Nav";
import Footer from "../sections/Footer";

function Section({ id, index, label, title, intro, children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="mb-8 flex items-end justify-between gap-6 border-b border-line pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-faint">
            {index} / {label}
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-fg sm:text-4xl">{title}</h2>
        </div>
      </div>
      {intro ? <p className="mb-8 max-w-3xl text-base leading-7 text-muted">{intro}</p> : null}
      {children}
    </section>
  );
}

export default function GeneratedPage({ plan }) {
  const featuredProjects = (plan.projects?.featuredSlugs || [])
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter(Boolean);

  const featuredSkills = new Set(plan.skills?.featured || []);
  const featuredCompanies = new Set(plan.experience?.featuredCompanies || []);

  return (
    <div className="noise relative isolate min-h-screen bg-night">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="guides h-full w-full" />
      </div>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="mx-auto flex min-h-[72vh] w-full max-w-6xl flex-col justify-center px-5 py-16 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-faint">
            {plan.hero?.eyebrow || "Generated portfolio"}
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[0.95] text-fg sm:text-7xl">
            {plan.hero?.title || "Latrell Marable"}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            {plan.hero?.subtitle || "Backend developer building Laravel systems with security, testing, and production reliability in mind."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-night transition hover:opacity-90"
            >
              {plan.hero?.ctaPrimary || "View projects"}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line px-5 py-3 text-sm font-semibold text-fg transition hover:border-accent"
            >
              {plan.hero?.ctaSecondary || "Contact"}
            </a>
          </div>
        </section>

        {plan.about ? (
          <Section id="about" index="02" label="About" title="About" intro={plan.about}>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-line bg-panel p-5">
                <p className="font-mono text-xs text-faint">Role</p>
                <p className="mt-2 text-fg">Backend Developer</p>
              </div>
              <div className="rounded-2xl border border-line bg-panel p-5">
                <p className="font-mono text-xs text-faint">Focus</p>
                <p className="mt-2 text-fg">Laravel, security, testing, delivery</p>
              </div>
              <div className="rounded-2xl border border-line bg-panel p-5">
                <p className="font-mono text-xs text-faint">Availability</p>
                <p className="mt-2 text-fg">Open to backend and platform work</p>
              </div>
            </div>
          </Section>
        ) : null}

        <Section
          id="skills"
          index="03"
          label="Skills"
          title={plan.skills?.title || "Skills"}
          intro={plan.skills?.intro}
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.category} className="rounded-2xl border border-line bg-panel p-5">
                <h3 className="font-mono text-sm text-fg">{group.category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full border px-3 py-1 text-xs ${
                        featuredSkills.has(item)
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-line text-muted"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="projects"
          index="04"
          label="Projects"
          title={plan.projects?.title || "Projects"}
          intro={plan.projects?.intro}
        >
          <div className="grid gap-5 lg:grid-cols-2">
            {(featuredProjects.length ? featuredProjects : projects).map((project) => (
              <article key={project.slug} className="rounded-2xl border border-line bg-panel p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl text-fg">{project.title}</h3>
                  <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                    {project.kind}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full border border-line px-2.5 py-1 text-xs text-faint">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="experience"
          index="05"
          label="Experience"
          title={plan.experience?.title || "Experience"}
          intro={plan.experience?.intro}
        >
          <div className="space-y-5">
            {experience
              .filter((item) => featuredCompanies.size === 0 || featuredCompanies.has(item.company))
              .map((item) => (
                <article key={item.company} className="rounded-2xl border border-line bg-panel p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-display text-2xl text-fg">{item.role}</h3>
                    <p className="font-mono text-xs text-faint">{item.period}</p>
                  </div>
                  <p className="mt-1 text-sm text-accent">{item.company}</p>
                  <p className="mt-4 text-sm leading-7 text-muted">{item.summary}</p>
                </article>
              ))}
          </div>
        </Section>

        <Section
          id="contact"
          index="06"
          label="Contact"
          title={plan.contact?.title || "Contact"}
          intro={plan.contact?.message}
        >
          <a
            href="mailto:latrellmarable00@gmail.com"
            className="inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-night transition hover:opacity-90"
          >
            {plan.contact?.cta || "Email me"}
          </a>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

Section.propTypes = {
  id: PropTypes.string,
  index: PropTypes.string,
  label: PropTypes.string,
  title: PropTypes.string,
  intro: PropTypes.string,
  children: PropTypes.node,
};

GeneratedPage.propTypes = {
  plan: PropTypes.shape({
    hero: PropTypes.object,
    about: PropTypes.string,
    skills: PropTypes.object,
    projects: PropTypes.object,
    experience: PropTypes.object,
    contact: PropTypes.object,
  }).isRequired,
};