import SectionLabel from "@/components/shared/SectionLabel";

export default function AboutSection() {
  return (
    <section id="about" className="section-base" aria-labelledby="about-heading">
      <div className="max-w-[1100px] mx-auto px-8">
        <SectionLabel>About</SectionLabel>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-12 md:gap-20 items-start mt-0">
          {/* Visual / Monogram */}
          <div className="fade-in relative">
            <div
              className="w-full aspect-square bg-[var(--surface)] border border-[var(--border-col)] flex items-center justify-center relative overflow-hidden"
              aria-hidden="true"
            >
              <span className="font-serif italic text-[14rem] text-[var(--accent)] opacity-15 leading-none select-none">
                RA
              </span>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <span className="font-serif text-[1.6rem] font-normal text-[var(--text-primary)]">
                  Rashmi Alpana
                </span>
                <span className="font-mono-dm text-[0.65rem] tracking-[0.18em] uppercase text-[var(--text-muted)]">
                  Gurugram, India
                </span>
              </div>
            </div>
            {/* Spinning ring */}
            <div
              className="absolute top-[-12px] right-[-12px] w-20 h-20 border-2 border-dashed border-[var(--accent)] rounded-full opacity-50 animate-spin-slow"
              aria-hidden="true"
            />
          </div>

          {/* Text */}
          <div className="fade-in" style={{ transitionDelay: "0.15s" }}>
            <h2 id="about-heading" className="font-serif text-[1.5rem] font-normal mb-5">
              SEO is a system, <em className="italic text-[var(--accent)]">not a tactic.</em>
            </h2>

            <p className="text-[0.95rem] text-[var(--text-secondary)] leading-[1.85] mb-5">
              I specialise in building organic growth engines — not one-off optimisations. My work spans programmatic
              SEO at scale, AI-assisted content pipelines, and the architectural decisions that make sites genuinely
              rankable across competitive verticals.
            </p>
            <p className="text-[0.95rem] text-[var(--text-secondary)] leading-[1.85] mb-5">
              At Trek Bikes I led SEO across NA, EU and APAC markets, collaborating with product, content and regional
              teams to deliver a 30% uplift in site-wide conversions. At IB Monotaro (IndustryBuying) I rebuilt on-page
              architecture from scratch — cutting bounce rates by 40% and growing organic traffic by 15% through
              data-driven landing pages and automated internal linking.
            </p>
            <p className="text-[0.95rem] text-[var(--text-secondary)] leading-[1.85] mb-5">
              I'm comfortable at the intersection of technical SEO, content strategy, and AI tooling — and I build
              workflows that scale without losing quality.
            </p>

            <div className="flex flex-col gap-3 mt-8" role="list" aria-label="Highlights">
              {[
                "BCA Graduate · 2019 · 76.33%",
                "SEMrush Certified · SEO Crash Course",
                "Based in Gurugram · Open to Global Roles",
              ].map((item) => (
                <div key={item} role="listitem" className="flex items-center gap-4 font-mono-dm text-[0.75rem] tracking-[0.08em] text-[var(--text-secondary)]">
                  <div className="w-[5px] h-[5px] bg-[var(--accent)] rounded-full flex-shrink-0" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
