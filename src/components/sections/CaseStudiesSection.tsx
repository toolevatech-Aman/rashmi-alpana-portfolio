import { CASE_STUDIES } from "@/constants/data";
import SectionLabel from "@/components/shared/SectionLabel";

export default function CaseStudiesSection() {
  return (
    <section id="cases" className="section-base" aria-labelledby="cases-heading">
      <div className="max-w-[1100px] mx-auto px-8">
        <SectionLabel>Case Studies</SectionLabel>
        <h2
          id="cases-heading"
          className="fade-in font-serif text-[clamp(2rem,4vw,3.2rem)] font-normal leading-[1.15] tracking-[-0.02em] mb-12"
        >
          Work that <em className="italic text-[var(--accent)]">tells a story</em>
        </h2>

        <div
          className="flex flex-col gap-px bg-[var(--border-col)] border border-[var(--border-col)]"
          role="list"
          aria-label="Case studies"
        >
          {CASE_STUDIES.map((cs, i) => (
            <article
              key={cs.num}
              role="listitem"
              className="fade-in bg-[var(--surface)] p-8 md:p-12 relative overflow-hidden transition-colors duration-[250ms] hover:bg-[var(--surface-2)]
                before:content-[''] before:absolute before:top-0 before:left-0 before:w-[3px] before:h-full before:bg-[var(--accent)] before:opacity-0 before:transition-opacity before:duration-[250ms] hover:before:opacity-100"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-8 mb-7">
                <div>
                  <p className="font-mono-dm text-[0.65rem] tracking-[0.2em] uppercase text-[var(--accent)] mb-2">
                    {cs.num} · {cs.company} · {cs.year}
                  </p>
                  <h3 className="font-serif text-[clamp(1.3rem,2.5vw,1.75rem)] font-normal leading-[1.25] text-[var(--text-primary)]">
                    {cs.title}<br />
                    <em className="italic text-[var(--accent)]">{cs.titleEm}</em>
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 flex-shrink-0">
                  {cs.pills.map((pill) => (
                    <span
                      key={pill.text}
                      className={`font-mono-dm text-[0.62rem] tracking-[0.1em] uppercase py-[0.35rem] px-[0.9rem] border whitespace-nowrap ${
                        pill.highlight
                          ? "border-[var(--accent)] text-[var(--accent)] bg-[rgba(168,85,247,0.07)]"
                          : "border-[var(--border-col)] text-[var(--text-muted)]"
                      }`}
                    >
                      {pill.text}
                    </span>
                  ))}
                </div>
              </div>

              {/* Body columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {cs.cols.map((col) => (
                  <div key={col.label}>
                    <p className="font-mono-dm text-[0.62rem] tracking-[0.18em] uppercase text-[var(--text-muted)] mb-3 pb-[0.6rem] border-b border-[var(--border-col)]">
                      {col.label}
                    </p>
                    {col.paragraphs.map((p, pi) => (
                      <p
                        key={pi}
                        className="text-[0.875rem] text-[var(--text-secondary)] leading-[1.75] mt-[0.6rem] first:mt-0"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {/* Results */}
              <div
                className="mt-8 pt-7 border-t border-[var(--border-col)] flex flex-wrap gap-6 md:gap-12"
                role="list"
                aria-label="Results"
              >
                {cs.results.map((r) => (
                  <div key={r.label} role="listitem">
                    <span
                      className="font-serif text-[2rem] font-bold text-[var(--accent)] leading-none block"
                      aria-label={`${r.num} ${r.label}`}
                    >
                      {r.num}
                    </span>
                    <span className="font-mono-dm text-[0.62rem] tracking-[0.12em] uppercase text-[var(--text-muted)] mt-1 block">
                      {r.label}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
