export function Section({ id, index, label, title, description, children, className = "" }) {
  return (
    <section id={id} className={`border-t border-line ${className}`}>
      <div className="shell py-16 md:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="label flex items-center gap-3">
              <span className="text-accent">{index}</span>
              <span className="h-px w-6 bg-line" />
              {label}
            </p>
            <h2 className="mt-4 text-[26px] leading-[1.15] tracking-[-0.02em] text-fg md:text-[34px]">
              {title}
            </h2>
          </div>
          {description ? (
            <div className="lg:col-span-6">
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-dim lg:pt-1">
                {description}
              </p>
            </div>
          ) : null}
        </div>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

export function Tag({ children }) {
  return (
    <span className="border border-line px-2 py-1 font-mono text-[12px]   text-dim">
      {children}
    </span>
  );
}
